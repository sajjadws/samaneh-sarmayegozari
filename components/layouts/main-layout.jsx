"use client";
import { Suspense, useState } from "react";
import Sidebar from "./components/sidebar/sidebar";
import Header from "./components/header/header";

export default function MainLayout({ children }) {
  const [theme, setTheme] = useState("light");

  return (
    <>
      {/* <Header theme={theme} setTheme={setTheme} /> */}
      <Suspense>
        <Header theme={theme} setTheme={setTheme} />
      </Suspense>
      <main className="d-flex w-100 overflow-hidden">
        {/* <Sidebar role="admin z-index-1" /> */}
        {/* <Sidebar className="z-index-1" /> */}
        <Suspense>
          <Sidebar className="z-index-1" />
        </Suspense>
        <section className="bg-color position-relative z-index-0 scrollbar-width-none section-layout px-md-6 px-sm-4 py-md-8 py-sm-6 w-100 gap-6 overflow-scroll px-8 py-10">
          <div className="main-background top-0 right-0 h-100 w-100"></div>
          {children}
        </section>
      </main>
    </>
  );
}
