import { createAuthClient } from "better-auth/react";
import { phoneNumberClient, usernameClient } from "better-auth/client/plugins";

export const clientSession = createAuthClient({
  plugins: [usernameClient(), phoneNumberClient()],
});

export const { signIn, signUp, signOut, useSession, phoneNumber } = clientSession;
