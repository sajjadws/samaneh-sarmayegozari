"use client";

import Footer from "@/components/layouts/landing/footer";
import Header from "@/components/layouts/landing/header";
import { useState } from "react";

export default function HomeLayout({ children }) {
  const [theme, setTheme] = useState("light");

  return (
    <>
      <Header theme={theme} setTheme={setTheme} />
      <main className="d-block">{children}</main>
      <Footer theme={theme} setTheme={setTheme} />
    </>
  );
}
