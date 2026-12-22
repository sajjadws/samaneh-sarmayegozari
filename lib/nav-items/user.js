import {
  IconChartBar,
  IconChartHistogram,
  IconClipboard,
  IconFileDescription,
  IconFolder,
  IconLayoutDashboard,
  IconMessageCircle,
  IconReceipt,
  IconSettings,
  IconWallet,
} from "@tabler/icons-react";
import { routes } from "../routes/routes";

export const userNavItems = [
  {
    title: "داشبورد",
    type: "link",
    href: routes.panels.user.dashboard,
    perm_list: ["all"],
    icon: (size = 20, className = "", strokeWidth = 1.5) => (
      <IconLayoutDashboard size={size} className={className} strokeWidth={strokeWidth} />
    ),
  },
  {
    title: "طرح ها",
    type: "subMenu",
    perm_list: ["all"],
    icon: (size = 20, className = "", strokeWidth = 1.5) => (
      <IconFolder size={size} className={className} strokeWidth={strokeWidth} />
    ),
    subMenu: [
      {
        title: "طرح های من",
        type: "link",
        href: routes.panels.user.projects.myProjects.root,
        perm_list: ["all"],
        icon: (size = 17, className = "", strokeWidth = 1.5) => (
          <IconFileDescription size={size} className={className} strokeWidth={strokeWidth} />
        ),
      },
      {
        title: "سرمایه گذاری های من",
        type: "link",
        href: routes.panels.user.projects.myInvestments,
        perm_list: ["all"],
        icon: (size = 17, className = "", strokeWidth = 1.5) => (
          <IconChartHistogram size={size} className={className} strokeWidth={strokeWidth} />
        ),
      },
    ],
  },
  {
    title: "کیف پول",
    type: "link",
    href: routes.panels.user.wallet.root,
    perm_list: ["all"],
    icon: (size = 20, className = "", strokeWidth = 1.5) => (
      <IconWallet size={size} className={className} strokeWidth={strokeWidth} />
    ),
  },
  {
    title: "درخواست ها",
    type: "link",
    href: routes.panels.user.requests,
    perm_list: ["all"],
    icon: (size = 20, className = "", strokeWidth = 1.5) => (
      <IconClipboard size={size} className={className} strokeWidth={strokeWidth} />
    ),
  },
  {
    title: "تیکت ها",
    type: "link",
    href: routes.panels.user.tickets.root,
    perm_list: ["all"],
    icon: (size = 20, className = "", strokeWidth = 1.5) => (
      <IconMessageCircle size={size} className={className} strokeWidth={strokeWidth} />
    ),
  },
];
