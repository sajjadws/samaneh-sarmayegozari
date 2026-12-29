"use server";

import { headers } from "next/headers";
import { auth } from "@/lib/auth/auth";
import { signupSchema } from "../validations/signup-schema";
import { verificationSchema } from "../validations/verification-schema";
import { prismadb } from "@/prisma/prismadb";
import { CompleteInfoSchema } from "../validations/complete-info-schema";
import { serverSession } from "@/lib/auth/server-session";

export const sendVerifyCode = async (values) => {
  try {
    const validateData = signupSchema.safeParse(values);

    if (!validateData.success) {
      return {
        ok: false,
        status: 400,
        message: "فرمت دیتای ارسالی صحیح نمیباشد",
        errors: validateData.error.flatten().fieldErrors,
      };
    }

    const { phoneNumber } = values;

    const user = await prismadb.user.findUnique({
      where: { phoneNumber },
      include: { userInformation: true },
    });

    if (user && user?.userInformation) {
      return {
        ok: false,
        status: 400,
        message: "این شماره تماس قبلا در سامانه ثبت شده است.",
      };
    }

    const createdUser = await prismadb.user.upsert({
      where: { phoneNumber },
      create: { phoneNumber },
      update: {},
    });

    const data = await auth.api.sendPhoneNumberOTP({
      body: { phoneNumber },
    });

    return {
      ok: true,
      data: { ...createdUser },
      message: "کد تایید با موفقیت ارسال شد.",
    };
  } catch (error) {
    console.log("[SEND_VERIFY_CODE_ERROR]", error);

    return {
      message: JSON.stringify({
        message: "Internal error",
        error: error.message,
      }),
      status: 500,
      ok: false,
    };
  }
};

export const checkVerifyCode = async (values) => {
  try {
    const validateData = verificationSchema.safeParse(values);

    if (!validateData.success) {
      return {
        ok: false,
        status: 400,
        message: "فرمت دیتای ارسالی صحیح نمیباشد",
        errors: validateData.error.flatten().fieldErrors,
      };
    }

    const { code, phoneNumber } = values;

    const data = await auth.api.verifyPhoneNumber({
      body: {
        phoneNumber,
        code,
        disableSession: false,
        updatePhoneNumber: false,
      },
    });

    return {
      ok: true,
      data,
      message: "شماره موبایل با موفقیت تأیید شد.",
    };
  } catch (error) {
    console.log("[CHECK_VERIFY_CODE_ERROR]", error);

    if (error?.statusCode === 400) {
      return {
        message: "کد وارد شده اشتباه می‌باشد",
        status: 400,
        ok: false,
      };
    }

    return {
      message: JSON.stringify({
        message: "Internal error",
        error: error.message,
      }),
      status: 500,
      ok: false,
    };
  }
};

export const completeInformation = async (values) => {
  const session = await serverSession();
  console.log("session", session);

  try {
    const validateData = CompleteInfoSchema.safeParse(values);

    if (!validateData.success) {
      return {
        ok: false,
        status: 400,
        message: "فرمت دیتای ارسالی صحیح نمیباشد",
        errors: validateData.error.flatten().fieldErrors,
      };
    }

    const user = await prismadb.user.findUnique({
      where: {
        id: session.user.id,
      },
      include: {
        userInformation: true,
      },
    });

    if (!user) {
      return {
        ok: false,
        status: 404,
        message: "کاربر یافت نشد.",
      };
    }

    if (user.userInformation) {
      return {
        ok: false,
        status: 400,
        message: "ثبت‌نام این کاربر قبلاً تکمیل شده است.",
      };
    }

    await auth.api.setPassword({
      body: {
        newPassword: values.password,
      },
      headers: await headers(),
    });

    const data = await prismadb.$transaction([
      prismadb.userInformation.create({
        data: {
          userId: user.id,
          firstName: values.firstName,
          lastName: values.lastName,
          nationalCode: values.nationalCode,
        },
      }),

      prismadb.user.update({
        where: { id: user.id },
        data: {
          name: `${values.firstName} ${values.lastName}`,
          registrationCompleted: true,
        },
      }),
    ]);

    console.log("dataaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", data);

    return {
      ok: true,
      data,
      message: "ثبت نام شما با موفقیت تکمیل شد.",
    };
  } catch (error) {
    console.log("[CHECK_VERIFY_CODE_ERROR]", error);

    return {
      message: JSON.stringify({
        message: "Internal error",
        error: error.message,
      }),
      status: 500,
      ok: false,
    };
  }
};
