"use client";

import { Button } from "@/miz/themes/react";
import { useEffect, useState } from "react";
import Image from "next/image";
import { IconMoon, IconSun } from "@tabler/icons-react";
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

  function handelThemeWebSite(event) {
    setTheme(event.target.checked ? "light" : "dark");
    setIsDark((prev) => !prev);
  }

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <header className="header">
      <div className="radius-all-medium bg-surface-color d-flex justify-content-space-between align-items-center container w-100 flex-row px-5 py-8">
        <div className="d-flex gap-11">
          <Link href={routes.landing.root}>
            {isDark ? (
              <Image width={220} height={40} alt="logo" src={"/media/images/Logo-dark.png"} />
            ) : (
              <Image width={220} height={40} alt="logo" src={"/media/images/Logo.png"} />
            )}
          </Link>
          <nav className="d-flex align-items-center gap-7">
            {items.map((item, index) => (
              <Link className="text-color" href={item.link} key={index}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="d-flex gap-7">
          <input
            type="checkbox"
            checked={theme == "light" ? true : false}
            onChange={(event) => handelThemeWebSite(event)}
            id="theme"
            hidden
          />
          <label htmlFor="theme">
            <div className="theme d-flex justify-content-center align-items-center radius-all-full">
              <div className="theme-icon bg-secondary-color radius-all-full d-flex justify-content-center align-items-center cursor-pointer">
                {isDark ? <IconMoon color="white" size={20} /> : <IconSun size={20} color="white" />}
              </div>
            </div>
          </label>
          <Link href={routes.auth.user.login}>
          <Button className="px-4 py-2">ورود / ثبت نام</Button></Link>
        </div>
      </div>
    </header>
  );
}
