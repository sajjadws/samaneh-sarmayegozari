"use client";

import { useEffect, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/hooks/use-user";
import { PageLoader } from "@/miz/themes/react";

export function AuthProvider({ children }) {
  const { getUser } = useUser();

  const router = useRouter();

  const [loading, startTransition] = useTransition();

  const getUserInfo = async () => {
    // const res = await getUser();
    // console.log("res", res);
  };

  useEffect(() => {
    startTransition(getUserInfo);
  }, []);

  if (loading) {
    return <PageLoader />;
  }

  return children;
}
