"use client";

import { useEffect, useState } from "react";
import { Avatar, AvatarImage } from "@/miz/themes/react/avatar/avatar";
import { IconBell, IconMoon, IconSun, IconUser, IconShieldCheck, IconLogout } from "@tabler/icons-react";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuGroup,
  DropdownMenuContent,
  DropdownMenuSeparator,
} from "@/miz/themes/react/dropdown-menu/dropdown-menu";
import Image from "next/image";

import "./header.scss";

export default function Header({ role, theme, setTheme }) {
  const [isDark, setIsDark] = useState(false);

  function handelThemeWebSite(event) {
    setTheme(event.target.checked ? "light" : "dark");
    setIsDark((prev) => !prev);
  }

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <header className="header bg-menu-color d-flex justify-content-space-between align-items-center w-100 px-8">
      <div className="d-flex cursor-pointer gap-11">
        <Image
          src={isDark ? "/media/images/Logo-dark.png" : "/media/images/Logo.png"}
          alt="Logo"
          width={155}
          height={27}
        />
      </div>
      <div className="d-flex align-items-center gap-6">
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
        <div className="position-relative d-flex align-items-center cursor-pointer">
          {isDark ? <IconBell color="white" size={30} stroke={1.2} /> : <IconBell size={30} stroke={1.2} />}
          <span className="badge bg-danger-regular-color on-primary-color aspect-ratio-1x1 radius-all-full d-flex justify-content-center align-items-center txt-size-small white-color position-absolute inset-start-0 top-0 h-50">
            3
          </span>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <button className="d-flex align-items-center bg-menu-color cursor-pointer gap-2">
                <div className="d-flex flex-column align-items-end">
                  <span className="text-color txt-size-normal">مدیر سیستم</span>
                  <span className="secondary-text-color txt-size-subtitle">مدیر کل</span>
                </div>
                <div className="d-flex align-items-center avatar flex-wrap gap-6">
                  <Avatar>
                    <AvatarImage
                      src="/media/images/profile.jpg"
                      alt="profile"
                      className="radius-all-full h-100 w-100"
                    />
                  </Avatar>
                </div>
              </button>
            }
          />
          <DropdownMenuContent
            className="shadow-light bg-color dropdown-content radius-all-normal w-100 p-3"
            align="start"
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel className="d-flex justify-content-end">
                <div className="d-flex align-items-center cursor-pointer gap-2">
                  <div className="d-flex flex-column align-items-end">
                    <span className="text-color txt-size-normal">مدیر سیستم</span>
                    <span className="secondary-text-color txt-size-subtitle">مدیر کل</span>
                  </div>
                  <div className="d-flex align-items-center avatar cursor-pointer flex-wrap gap-6">
                    <Avatar className="cursor-pointer">
                      <AvatarImage
                        src="/media/images/profile.jpg"
                        alt="profile"
                        className="radius-all-full h-100 w-100"
                      />
                    </Avatar>
                  </div>
                </div>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuGroup className="d-flex flex-column gap-3">
              <DropdownMenuSeparator className="divider-color" />
              <DropdownMenuItem className="txt-size-small text-color gap-1">
                <IconUser size={20} stroke={1.2} />
                مشخصات پروفایل
              </DropdownMenuItem>
              <DropdownMenuItem className="txt-size-small text-color gap-1">
                <IconShieldCheck size={20} stroke={1.2} />
                احراز هویت
              </DropdownMenuItem>
              <DropdownMenuItem className="txt-size-small d-flex align-items-center danger-regular-color gap-1">
                <IconLogout size={20} stroke={1.2} />
                خروج از حساب
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
