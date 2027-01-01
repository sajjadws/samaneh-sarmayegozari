"use client";

import { useUser } from "@/hooks/use-user";
import { clientSession } from "@/lib/auth/client-session";
import { routes } from "@/lib/routes/routes";
import { PageLoader } from "@/miz/themes/react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export function LoginProvider({ children }) {
  const { data: session, isPending } = clientSession.useSession();

  const { setData } = useUser();

  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (isPending || !session) return;

    const user = session.user;

    if (["ADMIN", "OPERATOR", "SUPERVISOR"].includes(user.rolePerm)) {
      router.replace(routes.panels.admin.dashboard);
    } else if (user.registrationCompleted) {
      router.replace(routes.panels.user.dashboard);
    } else {
      setData({ globalUser: null });
    }
  }, [session, isPending, pathname, router, setData]);

  if (isPending) {
    return <PageLoader />;
  }

  return children;
}
