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

// export const forgotPasswordCheckVerifyCode = async (values) => {
//   try {
//     const validateData = verificationSchema.safeParse(values);

//     if (!validateData.success) {
//       return {
//         ok: false,
//         status: 400,
//         message: "فرمت دیتای ارسالی صحیح نمیباشد",
//         errors: validateData.error.flatten().fieldErrors,
//       };
//     }

//     const { code, phoneNumber } = values;

//     const data = await auth.api.verifyPhoneNumber({
//       body: {
//         phoneNumber,
//         code,
//         disableSession: false,
//         updatePhoneNumber: false,
//       },
//     });

//     return {
//       ok: true,
//       data,
//       message: "شماره موبایل با موفقیت تأیید شد.",
//     };
//   } catch (error) {
//     console.log("[RESET_PASSWORD_CHECK_VERIFY_CODE_ERROR]", error);

//     if (error?.statusCode === 400) {
//       return {
//         message: "کد وارد شده اشتباه می‌باشد",
//         status: 400,
//         ok: false,
//       };
//     }

//     return {
//       message: JSON.stringify({
//         message: "Internal error",
//         error: error.message,
//       }),
//       status: 500,
//       ok: false,
//     };
//   }
// };
