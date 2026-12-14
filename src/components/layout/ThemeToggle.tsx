"use client";

import { useState, useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useLanguage } from "./LanguageProvider";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const dark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-label={t("themeDark")}
      aria-checked={mounted && dark}
      title={t("toggleTheme")}
      disabled={!mounted}
      onClick={() => setTheme(dark ? "light" : "dark")}
      className="inline-flex h-11 w-16 cursor-pointer items-center justify-center rounded-full"
    >
      <span className="relative flex h-7 w-14 items-center justify-between rounded-full border border-border bg-muted px-1.5 text-muted-foreground">
        <span className="absolute left-0.5 size-6 rounded-full bg-primary transition-transform duration-150 dark:translate-x-[26px]" />
        <Sun className="relative size-3.5 text-primary-foreground dark:text-muted-foreground" aria-hidden />
        <Moon className="relative size-3.5 dark:text-primary-foreground" aria-hidden />
      </span>
    </button>
  );
}
