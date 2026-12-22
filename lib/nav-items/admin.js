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
import { routes } from "@/lib/routes/routes";

export const adminNavItems = [
  {
    title: "داشبورد",
    type: "link",
    href: routes.panels.admin.dashboard,
    perm_list: ["all"],
    icon: (size = 20, className = "", strokeWidth = 1.5) => (
      <IconLayoutDashboard size={size} className={className} strokeWidth={strokeWidth} />
    ),
  },
  {
    title: "کاربران",
    type: "link",
    href: routes.panels.admin.users,
    perm_list: ["all"],
    icon: (size = 20, className = "", strokeWidth = 1.5) => (
      <IconUser size={size} className={className} strokeWidth={strokeWidth} />
    ),
  },
  {
    title: "طرح ها",
    type: "link",
    href: routes.panels.admin.projects,
    perm_list: ["all"],
    icon: (size = 20, className = "", strokeWidth = 1.5) => (
      <IconFileDescription size={size} className={className} strokeWidth={strokeWidth} />
    ),
  },
  {
    title: "تیکت ها",
    type: "link",
    href: routes.panels.admin.tickets.root,
    perm_list: ["all"],
    icon: (size = 20, className = "", strokeWidth = 1.5) => (
      <IconMessageCircle size={size} className={className} strokeWidth={strokeWidth} />
    ),
  },
  {
    title: "مدیریت لاگ‌ها",
    type: "link",
    href: routes.panels.admin.logs,
    perm_list: ["all"],
    icon: (size = 20, className = "", strokeWidth = 1.5) => (
      <IconReceipt size={size} className={className} strokeWidth={strokeWidth} />
    ),
  },
  {
    title: "گزارش ها",
    type: "link",
    href: routes.panels.admin.reports,
    perm_list: ["all"],
    icon: (size = 20, className = "", strokeWidth = 1.5) => (
      <IconChartBar size={size} className={className} strokeWidth={strokeWidth} />
    ),
  },
  {
    title: "مدیریت مالی",
    type: "link",
    href: routes.panels.admin.financial.root,
    perm_list: ["all"],
    icon: (size = 20, className = "", strokeWidth = 1.5) => (
      <IconWallet size={size} className={className} strokeWidth={strokeWidth} />
    ),
  },
  {
    title: "تنظیمات",
    type: "link",
    href: routes.panels.admin.settings.root,
    perm_list: ["all"],
    icon: (size = 20, className = "", strokeWidth = 1.5) => (
      <IconSettings size={size} className={className} strokeWidth={strokeWidth} />
    ),
  },
];
