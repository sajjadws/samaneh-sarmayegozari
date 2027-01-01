"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import { Avatar, AvatarImage } from "@/miz/themes/react/avatar/avatar";
import { routes } from "@/lib/routes/routes";
import { userNavItems } from "@/lib/nav-items/user";
import { adminNavItems } from "@/lib/nav-items/admin";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/miz/themes/react/collapsible/collapsible";
import { cn } from "cn";

import {
  IconChevronLeft,
  IconLayoutSidebarLeftCollapse,
  IconLayoutSidebarRightCollapse,
  IconDotsVertical,
  IconUser,
  IconShieldCheck,
  IconLogout,
} from "@tabler/icons-react";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from "@/miz/themes/react/dropdown-menu/dropdown-menu";

import { useUser } from "@/hooks/use-user";

function isPathActive(pathname, href) {
  if (!pathname || !href) return false;

  const currentPath = pathname.replace(/\/$/, "") || "/";
  const targetPath = href.replace(/\/$/, "") || "/";

  return currentPath === targetPath || (targetPath !== "/" && currentPath.startsWith(`${targetPath}/`));
}

function hasActiveDescendant(item, pathname) {
  return (
    item.subMenu?.some((subItem) => {
      return isPathActive(pathname, subItem.href) || hasActiveDescendant(subItem, pathname);
    }) ?? false
  );
}

export default function Sidebar({ theme, setTheme, ...props }) {
  const pathname = usePathname();

  const globalUser = useUser((state) => state.globalUser);

  const getFilteredNavItems = useUser((state) => state.getFilteredNavItems);

  const isAdminPanel = pathname.split("/")[1] === "admin";

  const navItems = isAdminPanel ? adminNavItems : userNavItems;

  const items = getFilteredNavItems(navItems);

  const [isClosed, setIsClosed] = useState(false);
  const [isOpening, setIsOpening] = useState(true);

  const [hiddenTitles, setHiddenTitles] = useState(() => new Set());
  const [openItems, setOpenItems] = useState(() => new Set());

  const { asideClassName, titleClassName, linkClassName } = props;

  const roleTitle = globalUser?.role?.title || globalUser?.rolePerm || "کاربر";

  const userName = globalUser?.name || "کاربر";

  const userEmail = globalUser?.email || globalUser?.phoneNumber || "";

  function isActive(href) {
    return isPathActive(pathname, href);
  }

  function getItemClassName(href) {
    const active = isActive(href);

    return cn(
      "link-item d-flex align-items-center radius-all-normal gap-2 overflow-hidden px-2 w-100 py-3 text-color",
      linkClassName,
      active ? "primary-border-right gradient-light-primary" : "",
    );
  }

  function handleOpenChange(itemKey, open) {
    setOpenItems((previous) => {
      const next = new Set(previous);

      if (open) {
        next.add(itemKey);
      } else {
        next.delete(itemKey);
      }

      return next;
    });
  }

  function handleCloseSideBar() {
    if (isClosed) {
      setHiddenTitles(new Set());
      setIsClosed(false);
      setIsOpening(true);
    } else {
      setIsOpening(false);
      setIsClosed(true);
    }
  }

  function handleTitleAnimationEnd(event, itemKey) {
    if (event.target !== event.currentTarget) return;

    if (event.animationName === "FadeOut" && isClosed) {
      setHiddenTitles((previous) => {
        const next = new Set(previous);
        next.add(itemKey);

        return next;
      });
    }
  }

  const isDark = theme === "dark";

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const logoSrc = {
    "true-true": "/media/images/Logo-dark.png",
    "true-false": "/media/images/Logo.png",
    "false-true": "/media/images/Logo-half-dark.png",
    "false-false": "/media/images/Logo-half-light.png",
  }[`${isOpening}-${isDark}`];

  return (
    <aside
      className={cn(
        "sidebar position-relative z-index-1 position-sticky flex-column align-items-md-center bg-menu-color bw-1 border-color bl-style-solid gap-3 p-4",
        asideClassName,
        isClosed && "close",
        isOpening && "opening",
      )}
    >
      <div className="scrollbar-width-none z-index-1 overflow-scroll">
        <Link href={routes.landing.root} className="wrapper-logo d-flex cursor-pointer px-7 pt-5 pb-3">
          <Image className="object-contain" src={logoSrc} alt="Logo" width={190} height={40} />
        </Link>

        <div
          onClick={handleCloseSideBar}
          className="d-flex align-items-center wrapper-iconlayoutsideber justify-content-center radius-all-full primary-color w-fit-content bg-menu-color position-absolute z-index-2 left-0 p-2"
        >
          {isOpening ? (
            <IconLayoutSidebarRightCollapse
              size={20}
              className={cn("cursor-pointer", isDark ? "on-primary-color" : "primary-color")}
              stroke={1.8}
            />
          ) : (
            <IconLayoutSidebarLeftCollapse
              size={20}
              stroke={1.8}
              className={cn("cursor-pointer", isDark ? "on-primary-color" : "primary-color")}
            />
          )}
        </div>

        <div className="d-flex flex-column wrapper-items mt-12">
          {items.map((item) => {
            const ItemIcon = item.icon;

            const itemKey = item.href ?? item.title;

            const parentIsActive = isActive(item.href) || hasActiveDescendant(item, pathname);

            return item.subMenu?.length > 0 ? (
              <Collapsible
                key={itemKey}
                open={openItems.has(itemKey) && isOpening}
                onOpenChange={(open) => handleOpenChange(itemKey, open)}
                className="d-flex flex-column gap-2"
              >
                <CollapsibleTrigger
                  nativeButton={false}
                  render={
                    <div
                      className={cn(
                        "link-item d-flex align-items-center radius-all-normal txt-size-small w-100 gap-2 overflow-hidden p-3",
                        linkClassName,
                        parentIsActive ? "gradient-light-primary primary-border-right text-color" : "text-color",
                      )}
                    >
                      {ItemIcon()}

                      <span
                        className={cn(
                          "title text-color",
                          titleClassName,
                          hiddenTitles.has(itemKey) ? "d-none" : "d-inline txt-size-subtitle",
                        )}
                        onAnimationEnd={(event) => handleTitleAnimationEnd(event, itemKey)}
                      >
                        {item.title}
                      </span>

                      {isOpening && <IconChevronLeft size={20} />}
                    </div>
                  }
                />

                <CollapsibleContent className="d-flex flex-column align-items-endgap-2 mis-4">
                  {item.subMenu.map((subItem) => {
                    const SubItemIcon = subItem.icon;

                    const subItemKey = subItem.href ?? subItem.title;

                    return (
                      <Link key={subItemKey} href={subItem.href} className={getItemClassName(subItem.href)}>
                        {SubItemIcon()}

                        <span
                          className={cn(
                            "title txt-size-subtitle",
                            titleClassName,
                            hiddenTitles.has(subItemKey) ? "d-none" : "d-inline",
                          )}
                          onAnimationEnd={(event) => handleTitleAnimationEnd(event, subItemKey)}
                        >
                          {subItem.title}
                        </span>
                      </Link>
                    );
                  })}
                </CollapsibleContent>
              </Collapsible>
            ) : (
              <Link key={itemKey} href={item.href} className={getItemClassName(item.href)}>
                {ItemIcon()}

                <span
                  className={cn(
                    "title txt-size-normal text-color",
                    titleClassName,
                    hiddenTitles.has(itemKey) ? "d-none" : "d-inline",
                  )}
                  size={70}
                  onAnimationEnd={(event) => handleTitleAnimationEnd(event, itemKey)}
                >
                  {item.title}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {isAdminPanel ? (
        <div className="wrapper-sidebar-avatar d-flex align-items-center primary-border-right gradient-light-primary radius-all-normal my-10 w-100 gap-3 p-2">
          <Avatar className="profile-card-avatar">
            <AvatarImage
              src={globalUser?.image || "/media/images/profile.jpg"}
              alt={userName}
              className="radius-all-full h-100 w-100"
            />
          </Avatar>

          <div className="profile-card-info d-flex flex-column gap-5">
            <p className="profile-card-name text-color txt-size-normal lh-0">{userName}</p>

            <div className="profile-card-details d-flex align-items-center txt-size-subtitle secondary-text-color lh-1 gap-1">
              <span className="bw-1 bl-style-solid border-color pl-1">{roleTitle}</span>

              <span>{globalUser?.rolePerm === "ADMIN" ? "دسترسی کامل" : "دسترسی محدود"}</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="wrapper-sidebar-avatar primary-border-right gradient-light-primary radius-all-normal d-flex align-items-center justify-content-space-between my-10 w-100 p-2">
          <div className="d-flex align-items-center w-100 gap-3">
            <Avatar className="profile-card-avatar">
              <AvatarImage
                src={globalUser?.image || "/media/images/profile.jpg"}
                alt={userName}
                className="radius-all-full h-100 w-100"
              />
            </Avatar>

            <div className="profile-card-info d-flex flex-column gap-5">
              <p className="profile-card-name text-color txt-size-normal lh-0">{userName}</p>

              <div className="profile-card-details d-flex align-items-center txt-size-subtitle secondary-text-color lh-1 gap-1">
                <span>{userEmail}</span>
              </div>
            </div>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <button
                  type="button"
                  className="bg-transparent-color cursor-pointer border-0 p-0"
                  aria-label="تنظیمات پروفایل"
                >
                  <IconDotsVertical className="secondary-text-color" size={20} />
                </button>
              }
            />

            <DropdownMenuContent
              className="shadow-light bg-specific-color dropdown-content radius-all-normal w-100 p-3"
              align="start"
            >
              <DropdownMenuGroup>
                <DropdownMenuLabel className="d-flex justify-content-start">
                  <div className="d-flex align-items-center cursor-pointer gap-2">
                    <Avatar className="cursor-pointer">
                      <AvatarImage
                        src={globalUser?.image || "/media/images/profile.jpg"}
                        alt={userName}
                        className="radius-all-full h-100 w-100"
                      />
                    </Avatar>

                    <div className="d-flex flex-column align-items-start">
                      <span className="text-color txt-size-normal">{userName}</span>

                      <span className="secondary-text-color txt-size-subtitle">{userEmail}</span>
                    </div>
                  </div>
                </DropdownMenuLabel>
              </DropdownMenuGroup>

              <DropdownMenuGroup className="d-flex flex-column">
                <DropdownMenuSeparator className="divider-color" />

                <DropdownMenuItem className="txt-size-small text-color gap-1">
                  <IconUser size={17} stroke={1.2} />
                  مشخصات پروفایل
                </DropdownMenuItem>

                <DropdownMenuItem className="txt-size-small text-color gap-1">
                  <IconShieldCheck size={17} stroke={1.2} />
                  احراز هویت
                </DropdownMenuItem>

                <DropdownMenuItem className="txt-size-small d-flex align-items-center danger-regular-color gap-1">
                  <IconLogout size={17} stroke={1.2} />
                  خروج از حساب
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}
    </aside>
  );
}
