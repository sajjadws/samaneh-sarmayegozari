"use server";

import { auth } from "@/lib/auth/auth";
import { signupSchema } from "../validations/signup-schema";
import { verificationSchema } from "../validations/verification-schema";
import { prismadb } from "@/prisma/prismadb";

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
    });

    if (user) {
      return {
        ok: false,
        status: 400,
        message: "این شماره تماس قبلا در سامانه ثبت شده است.",
      };
    }

    const createdUser = await prismadb.user.create({
      data: { phoneNumber },
    });

    const data = await auth.api.sendPhoneNumberOTP({
      body: { phoneNumber },
    });

    console.log("dataaaaaaaaaaaaaaaaaaaaaaaaaaaa", data);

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

    console.log("dataaaaaaaaaaaaaaaaaaaaaaaaaaaa", data);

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
