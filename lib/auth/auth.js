import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { username } from "better-auth/plugins";
import { prismadb } from "@/prisma/prismadb";

export const auth = betterAuth({
  database: prismaAdapter(prismadb, {
    provider: "postgresql",
  }),

  user: {
    additionalFields: {
      phoneNumber: {
        type: "string",
        required: true,
        unique: true,
      },
      rolePerm: {
        type: "string",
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
  ],
});
