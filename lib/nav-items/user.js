import {
  IconChartBar,
  IconFileDescription,
  IconLayoutDashboard,
  IconMessageCircle,
  IconReceipt,
  IconSettings,
  IconUser,
  IconWallet,
} from "@tabler/icons-react";

export const userNavItems = [
  {
    title: "داشبورد",
    type: "link",
    href: "/user/dashboard",
    perm_list: ["all"],
    icon: (size = 24, className = "", strokeWidth = 1.5) => (
      <IconLayoutDashboard size={size} className={className} strokeWidth={strokeWidth} />
    ),
  },
  {
    title: "طرح ها",
    type: "subMenu",
    perm_list: ["all"],
    icon: (size = 24, className = "", strokeWidth = 1.5) => (
      <IconFileDescription size={size} className={className} strokeWidth={strokeWidth} />
    ),
    subMenu: [
      {
        title: "طرح های من",
        type: "link",
        href: "/projects/my-projects",
        perm_list: ["all"],
        icon: (size = 24, className = "", strokeWidth = 1.5) => (
          <IconFileDescription size={size} className={className} strokeWidth={strokeWidth} />
        ),
      },
      {
        title: "سرمایه گذاری های من",
        type: "link",
        href: "/projects/my-investments",
        perm_list: ["all"],
        icon: (size = 24, className = "", strokeWidth = 1.5) => (
          <IconFileDescription size={size} className={className} strokeWidth={strokeWidth} />
        ),
      },
    ],
  },
  {
    title: "تیکت ها",
    type: "link",
    href: "/user/tickets",
    perm_list: ["all"],
    icon: (size = 24, className = "", strokeWidth = 1.5) => (
      <IconMessageCircle size={size} className={className} strokeWidth={strokeWidth} />
    ),
  },
  {
    title: "مدیریت لاگ‌ها",
    type: "link",
    href: "/user/logs",
    perm_list: ["all"],
    icon: (size = 24, className = "", strokeWidth = 1.5) => (
      <IconReceipt size={size} className={className} strokeWidth={strokeWidth} />
    ),
  },
  {
    title: "گزارش ها",
    type: "link",
    href: "/user/reports",
    perm_list: ["all"],
    icon: (size = 24, className = "", strokeWidth = 1.5) => (
      <IconChartBar size={size} className={className} strokeWidth={strokeWidth} />
    ),
  },
  {
    title: "مدیریت مالی",
    type: "link",
    href: "/user/financial",
    perm_list: ["all"],
    icon: (size = 24, className = "", strokeWidth = 1.5) => (
      <IconWallet size={size} className={className} strokeWidth={strokeWidth} />
    ),
  },
  {
    title: "تنظیمات",
    type: "link",
    href: "/user/settings",
    perm_list: ["all"],
    icon: (size = 24, className = "", strokeWidth = 1.5) => (
      <IconSettings size={size} className={className} strokeWidth={strokeWidth} />
    ),
  },
];
