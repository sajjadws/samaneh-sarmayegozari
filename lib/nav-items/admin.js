import { IconChartBar, IconFileDescription, IconLayoutDashboard, IconMessageCircle, IconReceipt, IconSettings, IconUser, IconWallet } from "@tabler/icons-react";

export const adminNavItems = [
  {
    title: "داشبورد",
    type: "link",
    href: "/admin/dashboard",
    perm_list: ["all"],
    icon: (size = 24, className = "", strokeWidth = 1.5) => (
      <IconLayoutDashboard size={size} className={className} strokeWidth={strokeWidth} />
    )
  },
  {
    title: "کاربران",
    type: "link",
    href: "/admin/users",
    perm_list: ["all"],
    icon: (size = 24, className = "", strokeWidth = 1.5) => (
      <IconUser size={size} className={className} strokeWidth={strokeWidth} />
    )
  },
  {
    title: "طرح ها",
    type: "link",
    href: "/admin/projects",
    perm_list: ["all"],
    icon: (size = 24, className = "", strokeWidth = 1.5) => (
      <IconFileDescription size={size} className={className} strokeWidth={strokeWidth} />
    )
  },
  {
    title: "تیکت ها",
    type: "link",
    href: "/admin/tickets",
    perm_list: ["all"],
    icon: (size = 24, className = "", strokeWidth = 1.5) => (
      <IconMessageCircle size={size} className={className} strokeWidth={strokeWidth} />
    )
  },
  {
    title: "مدیریت لاگ‌ها",
    type: "link",
    href: "/admin/logs",
    perm_list: ["all"],
    icon: (size = 24, className = "", strokeWidth = 1.5) => (
      <IconReceipt size={size} className={className} strokeWidth={strokeWidth} />
    )
  },
  {
    title: "گزارش ها",
    type: "link",
    href: "/admin/reports",
    perm_list: ["all"],
    icon: (size = 24, className = "", strokeWidth = 1.5) => (
      <IconChartBar size={size} className={className} strokeWidth={strokeWidth} />
    )
  },
  {
    title: "مدیریت مالی",
    type: "link",
    href: "/admin/financial",
    perm_list: ["all"],
    icon: (size = 24, className = "", strokeWidth = 1.5) => (
      <IconWallet size={size} className={className} strokeWidth={strokeWidth} />
    )
  },
  {
    title: "تنظیمات",
    type: "link",
    href: "/admin/settings",
    perm_list: ["all"],
    icon: (size = 24, className = "", strokeWidth = 1.5) => (
      <IconSettings size={size} className={className} strokeWidth={strokeWidth} />
    )
  },
];