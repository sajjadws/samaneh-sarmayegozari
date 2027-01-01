"use client";

import { useEffect } from "react";
import { useUser } from "@/hooks/use-user";
import { PageLoader, toast } from "@/miz/themes/react";
import { usePathname, useRouter } from "next/navigation";
import { routes } from "@/lib/routes/routes";
import { getUserBySession } from "@/lib/actions-helpers/get-user-by-session";

export function AuthProvider({ children }) {
  const { globalUser, setData, layoutLoading } = useUser();

  const router = useRouter();
  const pathname = usePathname();

  const unsuccessGetUser = (message, status) => {
    setData({ globalUser: null });
    if (pathname.startsWith("/admin")) {
      router.replace(routes.auth.admin.login);
    } else {
      if (status === 404) {
        router.replace(routes.auth.user.signUp);
      } else {
        router.replace(routes.auth.user.login);
      }
    }
    toast.add({
      title: message,
    });
  };

  const getUserInfo = async () => {
    try {
      const res = await getUserBySession();

      if (res?.ok && res?.data) {
        setData({ globalUser: res.data });
        if (!["ADMIN", "OPERATOR", "SUPERVISOR"].includes(res?.data?.role?.perm) && pathname.startsWith("/admin")) {
          toast.add({
            title: "شما به پنل کاربری بازگشتید",
          });
          router.replace(routes.panels.user.dashboard);
        }
      } else {
        unsuccessGetUser(res?.message, res?.status);
      }
    } catch (error) {
      unsuccessGetUser("مشکلی پیش آمده است.لطفا مجددا تلاش فرمایید.");
    } finally {
      setData({ layoutLoading: false });
    }
  };

  useEffect(() => {
    getUserInfo();
  }, []);

  return layoutLoading || !globalUser ? <PageLoader /> : children;
}
