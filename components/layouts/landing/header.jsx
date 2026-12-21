"use client";

import { Button } from "@/miz/themes/react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { IconMenu, IconMenu2, IconMoon, IconSun } from "@tabler/icons-react";
import { routes } from "@/lib/routes/routes";
import Link from "next/link";

const items = [
  {
    link: "/",
    label: "خانه",
  },
  {
    link: "/",
    label: "فرصت های سرمایه گذاری",
  },
];

export default function Header({ theme, setTheme }) {
  const [isDark, setIsDark] = useState(false);

  const headerRef = useRef(null);

  function handelThemeWebSite(event) {
    setTheme(event.target.checked ? "light" : "dark");
    setIsDark((prev) => !prev);
  }

  function handelScrollAnimation(event, element) {
    const scrollY = window.scrollY;
    element.classList.toggle("sticking", scrollY !== 0);
  }

  useEffect(() => {
    const header = headerRef.current;

    if (!header) return;

    function handelScroll(event) {
      handelScrollAnimation(event, header);
    }

    window.addEventListener("scroll", handelScroll);

    console.log(header.get);
    if (header) {
      const main = document.body.querySelector("main");
      const headerHeight = header.getBoundingClientRect().height;
      main.style.marginTop = `${headerHeight}px`;
    }

    return () => {
      window.removeEventListener("scroll", handelScroll);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <header ref={headerRef} className="header position-fixed animation-sticky z-index-10 top-0 w-100">
      <div className="radius-all-medium bg-surface-color d-flex justify-content-space-between align-items-center container w-100 flex-row px-5 py-7">
        <div className="d-flex align-items-center justify-content-lg-space-between gap-11 w-lg-66">
          <IconMenu2 className="d-none d-lg-inline-block"/>
          <Link href={routes.landing.root}>
            {isDark ? (
              <Image width={220} height={40} alt="logo" src={"/media/images/Logo-dark.png"} />
            ) : (
              <Image width={220} height={40} alt="logo" src={"/media/images/Logo.png"} />
            )}
          </Link>
          <nav className="d-flex d-lg-none align-items-center gap-7">
            {items.map((item, index) => (
              <Link className="text-color txt-size-normal" href={item.link} key={index}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="d-flex gap-7 w-lg-33 justify-content-lg-end">
          <input
            type="checkbox"
            checked={theme == "light" ? true : false}
            onChange={(event) => handelThemeWebSite(event)}
            id="theme"
            hidden
          />
          <label htmlFor="theme" className="d-lg-none">
            <div className="theme d-flex justify-content-center align-items-center radius-all-full">
              <div className="theme-icon bg-secondary-color radius-all-full d-flex justify-content-center align-items-center cursor-pointer">
                {isDark ? <IconMoon color="white" size={20} /> : <IconSun size={20} color="white" />}
              </div>
            </div>
          </label>
          <Link href={routes.auth.user.login}>
            <Button className="px-4 py-2">ورود / ثبت نام</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
