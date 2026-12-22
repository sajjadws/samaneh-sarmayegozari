"use client";

import { routes } from "@/lib/routes/routes";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Footer({ theme, setTheme }) {
  const isDark = theme == "dark" ? true : false;

  const items = [
    {
      link: "/",
      label: "خانه",
    },
    {
      link: "/",
      label: "سرمایه گذاری",
    },
    {
      link: "/",
      label: "خانه",
    },
    {
      link: "/",
      label: "سرمایه گذاری",
    },
    {
      link: "/",
      label: "خانه",
    },
    {
      link: "/",
      label: "سرمایه گذاری",
    },
  ];

  return (
    <footer className="footer bg-surface-color d-flex flex-column align-items-center radius-ss-medium radius-se-medium shadow-1 w-100 gap-8">
      <Link className="d-flex" href={routes.landing.root}>
        {isDark ? (
          <Image width={220} height={40} alt="logo" src={"/media/images/Logo-dark.png"} />
        ) : (
          <Image width={220} height={40} alt="logo" src={"/media/images/Logo.png"} />
        )}
      </Link>
      <div className="d-flex flex-lg-column justify-content-space-between align-items-center bw-1 border-style-solid border-secondary-color radius-all-large gap-15 px-6 py-7">
        <div className="d-flex w-lg-100 order-lg-3 align-items-start justify-content-lg-center w-30 gap-6">
          <Link href={routes.landing.root}>
            <Image width={90} height={100} alt="logo" src={"/media/images/samandehi-600x600 1.png"} />
          </Link>
          <Link href={routes.landing.root}>
            <Image width={90} height={100} alt="logo" src={"/media/images/110 1.png"} />
          </Link>
        </div>
        <div className="about-us order-lg-1 d-flex flex-column w-100 gap-3">
          <span className="title-text-color txt-size-mid-title font-weight-bold">درباره سامانه</span>
          <p className="title-text-color txt-size-subtitle txt-align-justify">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون
            بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع
            با هدف بهبود ابزارهای کاربردی می باشد
          </p>
        </div>
        <div className="d-flex flex-column order-lg-2 align-items-start w-lg-100 w-45 gap-4">
          <span className="title-text-color txt-size-mid-title font-weight-bold">دسترسی سریع:</span>
          <ul className="d-flex flex-column align-items-start w-100 gap-3">
            {items.map((item, index) => (
              <li className="link-item text-color txt-size-normal" key={index}>
                <Link href={item.link} key={index}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <span className="txt-size-subtitle text-color">تمامی حقوق محفوظ است.</span>
    </footer>
  );
}
