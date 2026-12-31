"use server";

import { auth } from "@/lib/auth/auth";
import { prismadb } from "@/prisma/prismadb";
import { verificationSchema } from "../validations/verification-schema";
import { passwordRecoverySchema } from "../validations/password-recovery-schema";

export const forgotPasswordSendVerifyCode = async (values) => {
  try {
    const validateData = passwordRecoverySchema.safeParse(values);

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

    if (!user || !user?.userInformation) {
      return {
        ok: false,
        status: 404,
        message: "این شماره تماس در سامانه وجود ندارد. لطفا ابتدا ثبت نام کنید.",
      };
    }

    const data = await auth.api.requestPasswordResetPhoneNumber({
      body: { phoneNumber },
    });

    return {
      ok: true,
      message: "کد تایید با موفقیت ارسال شد.",
    };
  } catch (error) {
    console.log("[RESET_PASSWORD_SEND_VERIFY_CODE_ERROR]", error);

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

export const forgotPasswordResetPassword = async (values) => {
  console.log(values);
  try {
    const codeValidation = verificationSchema.safeParse(values);

    if (!codeValidation?.success) {
      return {
        ok: false,
        status: 400,
        message: "فرمت دیتای ارسالی صحیح نمیباشد",
        errors: verificationSchema.error.flatten().fieldErrors,
      };
    }

    const { code, phoneNumber, password } = values;

    await auth.api.resetPasswordPhoneNumber({
      body: {
        phoneNumber,
        otp: code,
        newPassword: password,
      },
    });

    return {
      ok: true,
      status: 200,
      message: "رمز عبور با موفقیت تغییر کرد.",
    };
  } catch (error) {
    console.error("[FORGOT_PASSWORD_RESET_ERROR]", error);

    return {
      ok: false,
      status: 400,
      message: "کد تأیید منقضی شده است.",
    };
  }
};
