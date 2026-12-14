"use client";

import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Menu, X, FileText } from "lucide-react";
import {
  Dribbble,
  Github,
  Linkedin,
  type BrandIcon,
} from "@/components/icons/BrandIcons";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "./LanguageProvider";
import Button from "@/components/ui/Button";
import ResumeModal from "@/components/portfolio/ResumeModal";
import { useDialogFocus } from "@/hooks/useDialogFocus";
import { Socials, Profile } from "@/types";
import { PRIMARY_NAV, isNavActive } from "@/lib/site-nav";
import { cn } from "@/lib/cn";

interface Props {
  profile: Profile | null;
}

const SOCIAL_CONFIG: Partial<
  Record<keyof Socials, { icon: BrandIcon; label: string }>
> = {
  github: { icon: Github, label: "Github" },
  dribbble: { icon: Dribbble, label: "Dribbble" },
  linkedin: { icon: Linkedin, label: "LinkedIn" },
};

const HEADER_ITEMS: (keyof Socials)[] = ["github", "dribbble", "linkedin"];

export default function Header({ profile }: Props) {
  const { t } = useLanguage();
  const pathname = usePathname() || "/";
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const menuId = useId();
  const panelRef = useDialogFocus<HTMLDivElement>({
    open: menuOpen,
    onClose: () => setMenuOpen(false),
  });
  const socials = (profile?.socials || {}) as Socials;

  const navItems = PRIMARY_NAV.map((item) => ({
    ...item,
    label: t(item.labelKey),
    active: isNavActive(pathname, item.href),
  }));

  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [menuOpen]);

  const socialLinks = HEADER_ITEMS.map((key) => {
    const url = socials[key];
    const config = SOCIAL_CONFIG[key];
    if (!url || !config) return null;
    return { key, url, config };
  }).filter(Boolean) as {
    key: keyof Socials;
    url: string;
    config: { icon: BrandIcon; label: string };
  }[];

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 w-full z-50 bg-background/95"
        initial={reduceMotion ? false : { y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: reduceMotion ? 0.01 : 0.4,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 min-w-0">
            <Link
              href="/"
              className="flex min-h-11 items-center gap-2.5 min-w-0"
              onClick={() => setMenuOpen(false)}
            >
              <span className="font-display text-lg tracking-[-0.02em] text-foreground">
                Ndaru
              </span>
            </Link>
            <nav
              className="hidden lg:flex items-center gap-1"
              aria-label={t("menu")}
            >
              {navItems.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={item.active ? "page" : undefined}
                  className={cn(
                    "relative px-3 py-2 text-sm transition-colors",
                    item.active
                      ? "text-foreground font-medium"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                  {item.active && (
                    <span
                      aria-hidden
                      className="absolute inset-x-3 -bottom-px h-px bg-[var(--accent)]"
                    />
                  )}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-0.5 shrink-0">
            <nav
              className="hidden md:flex items-center"
              aria-label={t("connect")}
            >
              {socialLinks.map(({ key, url, config }) => {
                const Icon = config.icon;
                return (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 w-11 items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                    aria-label={config.label}
                  >
                    <Icon className="w-4 h-4" aria-hidden />
                  </a>
                );
              })}
            </nav>

            <LanguageSwitcher />
            <ThemeToggle />

            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="hidden sm:inline-flex"
              onClick={() => setResumeOpen(true)}
            >
              <FileText className="w-3.5 h-3.5" aria-hidden />
              <span>{t("resume")}</span>
            </Button>

            <Button
              href="/contact"
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex ml-1"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden />
              <span>{t("contact")}</span>
            </Button>

            <Button
              type="button"
              variant="icon"
              className="size-12 cursor-pointer lg:hidden"
              aria-expanded={menuOpen}
              aria-controls={menuId}
              aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? (
                <X className="pointer-events-none size-5" aria-hidden />
              ) : (
                <Menu className="pointer-events-none size-5" aria-hidden />
              )}
            </Button>
          </div>
        </div>

        {menuOpen && (
          <div
            aria-hidden
            className="absolute inset-x-0 top-full h-dvh bg-black/40 lg:hidden"
            onClick={() => setMenuOpen(false)}
          />
        )}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id={menuId}
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label={t("menu")}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.2 }}
              className="relative max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-border bg-background lg:hidden"
            >
              <nav
                className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-1"
                aria-label={t("menu")}
              >
                {navItems.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    aria-current={item.active ? "page" : undefined}
                    className={cn(
                      "block min-h-11 px-1 py-3 text-base transition-colors border-b border-border",
                      item.active
                        ? "text-foreground font-medium"
                        : "text-muted-foreground",
                    )}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <button
                  type="button"
                  className="block w-full min-h-11 px-1 py-3 text-left text-base text-muted-foreground border-b border-border"
                  onClick={() => {
                    setMenuOpen(false);
                    setResumeOpen(true);
                  }}
                >
                  {t("resume")}
                </button>
                <Link
                  href="/contact"
                  className="block min-h-11 px-1 py-3 text-base text-foreground font-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  {t("contact")}
                </Link>
              </nav>
              {socialLinks.length > 0 && (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-5 flex items-center gap-1">
                  {socialLinks.map(({ key, url, config }) => {
                    const Icon = config.icon;
                    return (
                      <a
                        key={key}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 w-11 items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                        aria-label={config.label}
                      >
                        <Icon className="w-4 h-4" aria-hidden />
                      </a>
                    );
                  })}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
