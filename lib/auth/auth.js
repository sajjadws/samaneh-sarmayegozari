import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { username, phoneNumber } from "better-auth/plugins";
import { prismadb } from "@/prisma/prismadb";
import { handleSendSMS } from "@/lib/handle-send-sms";
import { nextCookies } from "better-auth/next-js";

const sendSMS = async (mobile, code) => {
  console.log("mobile", mobile);
  console.log("code", code);

  const smsInitialData = {
    mobile,
    templateId: "151988",
    parameters: [{ name: "CODE", value: code }],
  };

  // await handleSendSMS(smsInitialData);
};

export const auth = betterAuth({
  database: prismaAdapter(prismadb, {
    provider: "postgresql",
  }),

  user: {
    additionalFields: {
      rolePerm: {
        type: "string",
        input: false,
      },
      registrationCompleted: {
        type: "boolean",
        input: false,
      },
    },
  },

  emailAndPassword: {
    enabled: true,
  },

  plugins: [
    username({
      minUsernameLength: 3,
      maxUsernameLength: 30,
      displayUsername: false,
    }),

    phoneNumber({
      sendOTP: async ({ phoneNumber, code }) => {
        await sendSMS(phoneNumber, code);
      },

      sendPasswordResetOTP: async ({ phoneNumber, code }) => {
        await sendSMS(phoneNumber, code);
      },

      otpLength: 6,
      expiresIn: 300,
      allowedAttempts: 3,
    }),

    nextCookies(),
  ],
});
