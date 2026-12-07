import { MessageKey } from "@/lib/i18n";
import { ProjectTrack } from "@/types";

export const TRACK_STORAGE_KEY = "portfolio_track";

export type SiteNavItem = {
  id: string;
  href: string;
  labelKey: MessageKey;
};

export const PRIMARY_NAV: SiteNavItem[] = [
  { id: "design", href: "/design", labelKey: "design" },
  { id: "engineering", href: "/engineering", labelKey: "engineering" },
  { id: "about", href: "/about", labelKey: "about" },
];

export const FOOTER_NAV: SiteNavItem[] = [
  ...PRIMARY_NAV,
  { id: "contact", href: "/contact", labelKey: "contact" },
];

export function rememberTrack(track: ProjectTrack) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(TRACK_STORAGE_KEY, track);
  } catch {
    // ignore
  }
}

export function isNavActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
