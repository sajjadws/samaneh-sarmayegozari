"use client";
import { useState } from "react";
import Sidebar from "./components/sidebar/sidebar";
import Header from "./components/header/header";

export default function MainLayout({ children }) {
  const [theme, setTheme] = useState("light");

  return (
    <>
      <Header theme={theme} setTheme={setTheme} />
      <main className="d-flex w-100 overflow-hidden">
        <Sidebar role="admin" />
        <section className="bg-color scrollbar-width-none section-layout w-100 gap-6 overflow-scroll px-8 py-10">
          <div className="main-background"></div>
          {children}
        </section>
      </main>
    </>
  );
}
