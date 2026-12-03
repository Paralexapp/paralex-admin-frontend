import {
  PiSquaresFour,
  PiUsers,
  PiGavel,
  PiSteeringWheel,
  PiScales,
  PiPackage,
  PiArrowsLeftRight,
  PiNewspaper,
  PiGearSix,
  PiSealCheck,
  PiIdentificationCard,
  PiFolderOpen,
  PiArrowSquareOut,
  PiUsersThree,
  PiDeviceMobile,
  PiMapPinArea,
  PiShieldCheck,
} from "react-icons/pi";
import { ADMIN_VERIFYLAWYER_URL } from "../utils/constants";

/** Sidebar structure. `match` lists extra path prefixes that should highlight the item. */
export const navSections = [
  {
    label: "Overview",
    items: [{ to: "/admin/dashboard", label: "Dashboard", icon: PiSquaresFour, match: ["/admin"] }],
  },
  {
    label: "People",
    items: [
      { to: "/admin/users", label: "Users", icon: PiUsers, match: ["/admin/user/", "/admin/add-user"] },
      { to: "/admin/lawyers", label: "Lawyers", icon: PiGavel, match: ["/admin/lawyer/", "/admin/add-lawyer"] },
      { to: "/admin/lawyer-verification", label: "Lawyer verification", icon: PiSealCheck },
      { to: "/admin/drivers", label: "Drivers", icon: PiSteeringWheel, match: ["/admin/driver/", "/admin/add-driver"] },
      { to: "/admin/online-riders", label: "Online riders", icon: PiMapPinArea },
      { to: "/admin/process-servers", label: "Process servers", icon: PiShieldCheck, match: ["/admin/process-server/", "/admin/bailiff"] },
    ],
  },
  {
    label: "Operations",
    items: [
      { to: "/admin/bailbond", label: "Bail bonds", icon: PiScales },
      { to: "/admin/logistics", label: "Deliveries", icon: PiPackage },
      { to: "/admin/transaction", label: "Transactions", icon: PiArrowsLeftRight },
    ],
  },
  {
    label: "Records",
    items: [
      { to: "/admin/lcis", label: "LCIS inmates", icon: PiIdentificationCard },
      { to: "/admin/bims", label: "BIMS bail records", icon: PiFolderOpen },
    ],
  },
  {
    label: "Content",
    items: [
      { to: "/admin/post-news", label: "Post news", icon: PiNewspaper },
      { to: "/admin/network-posts", label: "Network posts", icon: PiUsersThree },
      { href: ADMIN_VERIFYLAWYER_URL, label: "NBA lawyer search", icon: PiArrowSquareOut, external: true },
    ],
  },
  {
    label: "Settings",
    items: [
      { to: "/admin/settings", label: "Admins", icon: PiGearSix },
      { to: "/admin/app-updates", label: "App updates", icon: PiDeviceMobile },
    ],
  },
];

/** Page titles for the top bar, by path prefix (longest match wins) */
const titles = [
  ["/admin/dashboard", "Dashboard"],
  ["/admin/users", "Users"],
  ["/admin/user/", "User profile"],
  ["/admin/add-user", "Add user"],
  ["/admin/lawyers", "Lawyers"],
  ["/admin/lawyer/", "Lawyer profile"],
  ["/admin/lawyer-verification", "Lawyer verification"],
  ["/admin/add-lawyer", "Add lawyer"],
  ["/admin/drivers", "Drivers"],
  ["/admin/driver/", "Driver profile"],
  ["/admin/add-driver", "Add driver"],
  ["/admin/online-riders", "Online riders"],
  ["/admin/process-servers", "Process servers"],
  ["/admin/process-server/", "Process server profile"],
  ["/admin/bailiffs", "Process servers"],
  ["/admin/bailiff/", "Process server profile"],
  ["/admin/bailbond/", "Bail bond request"],
  ["/admin/bailbond", "Bail bonds"],
  ["/admin/logistics", "Deliveries"],
  ["/admin/transaction", "Transactions"],
  ["/admin/post-news", "Post news"],
  ["/admin/network-posts", "Network posts"],
  ["/admin/settings", "Admins"],
  ["/admin/app-updates", "App updates"],
  ["/admin/notifications", "Notifications"],
  ["/admin/lcis", "LCIS inmates"],
  ["/admin/lcis/record", "Inmate record"],
  ["/admin/bims", "BIMS bail records"],
  ["/admin/bims/", "Bail record"],
];

export const titleFor = (pathname) =>
  titles.filter(([prefix]) => pathname.startsWith(prefix)).sort((a, b) => b[0].length - a[0].length)[0]?.[1] || "Dashboard";

export const isActive = (item, pathname) => {
  if (!item.to) return false;
  if (pathname === item.to || pathname.startsWith(item.to + "/")) return true;
  return (item.match || []).some((prefix) => (prefix === "/admin" ? pathname === "/admin" || pathname === "/admin/" : pathname.startsWith(prefix)));
};
