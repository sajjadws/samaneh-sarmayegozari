"use client";

import { useEffect, useTransition } from "react";
import { useUser } from "@/hooks/use-user";
import { PageLoader } from "@/miz/themes/react";

export function AuthProvider({ children }) {
  const { setData, getUser, layoutLoading } = useUser();

  const getUserInfo = async () => {
    const res = await getUser();
    console.log("res", res);
    setData({ layoutLoading: false });
  };

  useEffect(() => {
    getUserInfo();
  }, []);

  return layoutLoading ? <PageLoader /> : children;
}
