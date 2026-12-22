"use client";
import { Suspense, useState } from "react";
import Sidebar from "./components/sidebar/sidebar";
import Header from "./components/header/header";
import "@/sass/layouts/_layout.scss";

export default function MainLayout({ children }) {
  const [theme, setTheme] = useState("light");

  return (
    <>
      <Suspense>
        <Header theme={theme} setTheme={setTheme} />
      </Suspense>
      <Suspense>
        <Sidebar theme={theme} setTheme={setTheme} className="z-index-1" />
      </Suspense>
      <main className="panel-page d-flex h-100 w-100 overflow-y-scroll">
        <section className="bg-color position-relative z-index-0 section-layout px-md-6 px-sm-4 py-md-8 py-sm-6 w-100 gap-6 overflow-scroll px-8 py-10">
          <div className="main-background top-0 right-0 h-100 w-100"></div>
          {children}
        </section>
      </main>
    </>
  );
}
