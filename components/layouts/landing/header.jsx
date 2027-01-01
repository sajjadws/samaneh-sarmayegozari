"use client";

import { Button } from "@/miz/themes/react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { IconMenu2, IconMoon, IconSun, IconX } from "@tabler/icons-react";
import { routes } from "@/lib/routes/routes";
import Link from "next/link";
import { cn } from "cn";
import { useSession } from "@/lib/auth/client-session";

const items = [
  {
    link: routes.landing.root,
    label: "خانه",
  },
  {
    link: routes.landing.investments.root,
    label: "فرصت های سرمایه گذاری",
  },
];

export default function Header({ theme, setTheme }) {
  const { data: session } = useSession();

  const [isDark, setIsDark] = useState(false);

  const [isOpenSidebar, setIsOpenSidebar] = useState(false);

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

    return () => {
      window.removeEventListener("scroll", handelScroll);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <header ref={headerRef} className="header position-fixed animation-sticky z-index-10 top-0 w-100">
      <div className="radius-all-medium bg-surface-color d-flex justify-content-space-between align-items-center container w-100 flex-row p-5">
        <div className="d-flex align-items-center justify-content-lg-space-between w-lg-50 gap-11">
          <IconMenu2
            onClick={() => setIsOpenSidebar(!isOpenSidebar)}
            className="d-none d-lg-inline-block text-color cursor-pointer"
          />
          <div
            onClick={() => setIsOpenSidebar(false)}
            className={cn(
              "sidebar-backdrop position-absolute w-100vw h-100vh bg-primary-color top-0 left-0 opacity-0",
              isOpenSidebar ? "show" : "hidden",
            )}
          ></div>
          <div
            className={cn(
              "sidebar z-index-1 d-flex flex-column h-100vh bg-surface-color position-absolute inset-start-0 top-0 w-70 gap-5 px-5 py-7",
              isOpenSidebar ? "open" : "close",
            )}
          >
            <IconX onClick={() => setIsOpenSidebar(false)} className="text-color cursor-pointer" />
            <hr className="border-color bw-1 border-style-solid" />
            <div className="d-flex flex-column gap-4">
              <Link href={routes.landing.root}>
                {isDark ? (
                  <Image
                    className="logo-typography-sidebar object-contain"
                    width={97}
                    height={17}
                    alt="logo"
                    src={"/media/images/Logo-dark.png"}
                  />
                ) : (
                  <Image
                    className="logo-typography-sidebar object-contain"
                    width={97}
                    height={17}
                    alt="logo"
                    src={"/media/images/Logo.png"}
                  />
                )}
              </Link>
              <ul className="d-flex flex-column gap-4">
                {items.map((item) => (
                  <li key={item.link}>
                    <Link className="link-item text-color txt-size-normal" href={item.link} key={item.link}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <input
              type="checkbox"
              checked={theme == "light" ? true : false}
              onChange={(event) => handelThemeWebSite(event)}
              id="theme"
              hidden
            />
            <label htmlFor="theme" className="position-absolute inset-start-0 bottom-0 m-5">
              <div className="theme d-flex justify-content-center align-items-center radius-all-full">
                <div className="theme-icon bg-secondary-color radius-all-full d-flex justify-content-center align-items-center cursor-pointer">
                  {isDark ? <IconMoon color="white" size={20} /> : <IconSun size={20} color="white" />}
                </div>
              </div>
            </label>
          </div>
          <Link className="d-flex" href={routes.landing.root}>
            {isDark ? (
              <>
                <Image
                  className="logo-typography d-inline-block d-lg-none object-contain"
                  width={220}
                  height={40}
                  alt="logo"
                  src={"/media/images/Logo-dark.png"}
                />
                <Image
                  className="logo d-none d-lg-inline-block object-contain"
                  width={24}
                  height={21}
                  alt="logo"
                  src={"/media/images/logo-half-dark.png"}
                />
              </>
            ) : (
              <>
                <Image
                  className="logo-typography d-inline-block d-lg-none object-contain"
                  width={220}
                  height={40}
                  alt="logo"
                  src={"/media/images/Logo.png"}
                />
                <Image
                  className="logo d-none d-lg-inline-block object-contain"
                  width={24}
                  height={21}
                  alt="logo"
                  src={"/media/images/logo-half-light.png"}
                />
              </>
            )}
          </Link>
          <nav className="d-flex d-lg-none align-items-center gap-7">
            {items.map((item) => (
              <Link className="link-item text-color txt-size-normal" href={item.link} key={item.link}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="d-flex w-lg-25 justify-content-lg-end gap-7">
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
          {session && ["ADMIN", "OPERATOR", "SUPERVISOR"].includes(session?.user?.rolePerm) ? (
            <Link href={routes.panels.admin.dashboard}>
              <Button className="px-4 py-2">ورود به پنل ادمین</Button>
            </Link>
          ) : session && session?.user?.rolePerm === "USER" && session?.user?.registrationCompleted ? (
            <Link href={routes.panels.user.dashboard}>
              <Button className="px-4 py-2">ورود به پنل کاربری</Button>
            </Link>
          ) : (
            <Link href={routes.auth.user.login}>
              <Button className="px-4 py-2">ورود / ثبت نام</Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
