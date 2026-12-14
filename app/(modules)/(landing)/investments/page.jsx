"use client";

import { useState } from "react";
import "@/sass/pages/_investments.scss";
import "@/public/css/miz.min.css";
import ProjectsFilters from "./components/fillters";
import { Suspense } from "react";
import "@/sass/pages/_profille.scss";

export default function ExplorerPage() {
  return (
    <main className="explorer-page d-flex flex-column">
      <section className="explorer-banner h-50vh position-relative align-items-center d-flex flex-column justify-content-end w-100 px-0">
        <h1 className="on-primary-color font-weight-bold txt-size-extra-title">فرصت هایی بینظیر برای سرمایه گذاری</h1>
        <Suspense>
          <ProjectsFilters />
        </Suspense>
      </section>
      <section>
        <div className="explorer-projects d-grid grid-3 grid-sm-1 gap-6 px-14 py-20"></div>
      </section>
    </main>
  );
}
