import {
  LayoutDashboard,
  BookOpen,
  BarChart2,
  Trophy,
  Settings,
  Bell,
  User,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, href: "/" },
  { id: "courses",   label: "My Courses", icon: BookOpen,         href: "/courses" },
  { id: "progress",  label: "Progress",   icon: BarChart2,        href: "/progress" },
  { id: "achievements", label: "Achievements", icon: Trophy,      href: "/achievements" },
  { id: "notifications", label: "Alerts", icon: Bell,             href: "/notifications" },
];

export const BOTTOM_NAV_ITEMS: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, href: "/" },
  { id: "courses",   label: "Courses",   icon: BookOpen,         href: "/courses" },
  { id: "progress",  label: "Progress",  icon: BarChart2,        href: "/progress" },
  { id: "profile",   label: "Profile",   icon: User,             href: "/profile" },
  { id: "settings",  label: "Settings",  icon: Settings,         href: "/settings" },
];

/** 
 * Deterministic seeded pseudo-random number generator (mulberry32).
 * Produces the same sequence on both server and client — fixes hydration mismatch.
 */
function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s |= 0; s = s + 0x6D2B79F5 | 0;
    let t = Math.imul(s ^ s >>> 15, 1 | s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

/** Generate 53 weeks × 7 days of deterministic activity data */
function generateActivityData(): number[] {
  const rand = seededRandom(0xDEADBEEF); // fixed seed = same on server + client
  const seedPattern = [0, 0, 1, 2, 3, 4, 5, 6, 4, 3, 2, 1, 0, 0, 1, 1, 3, 5, 8, 4, 2, 0];
  const data: number[] = [];
  for (let i = 0; i < 53 * 7; i++) {
    const base = seedPattern[i % seedPattern.length];
    const jitter = rand() > 0.6 ? Math.floor(rand() * 4) : 0;
    data.push(Math.min(base + jitter, 9));
  }
  // Ensure the last 30 days have more activity (recent = more active)
  for (let i = data.length - 30; i < data.length; i++) {
    data[i] = Math.max(data[i], Math.floor(rand() * 6));
  }
  return data;
}

export const ACTIVITY_DATA: number[] = generateActivityData();

export const STREAK_DAYS = 14;
export const STUDENT_NAME = "Alex";
export const STUDENT_ROLE = "Full Stack Developer";
export const STUDENT_AVATAR_INITIALS = "AJ";

export const ACCENT_COLORS = [
  "var(--accent-primary)",
  "var(--accent-secondary)",
  "var(--accent-cyan)",
  "var(--accent-green)",
];
