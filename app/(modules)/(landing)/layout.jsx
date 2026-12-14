"use client";

import Footer from "@/components/layouts/footer";
import Header from "@/components/layouts/header";
import { useState } from "react";

export default function HomeLayout({ children }) {
  const [theme, setTheme] = useState("light");

  return (
    <>
      <Header theme={theme} setTheme={setTheme} />
      <main className="d-block">{children}</main>
      <Footer />
    </>
  );
}
