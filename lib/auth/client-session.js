import { createAuthClient } from "better-auth/react";
import { usernameClient } from "better-auth/client/plugins";

export const clientSession = createAuthClient({
  plugins: [
    usernameClient({
      displayUsername: false,
    }),
  ],
});

export const { signIn, signUp, signOut, useSession } = clientSession;
