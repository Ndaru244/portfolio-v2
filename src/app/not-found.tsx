"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FileQuestion, ArrowLeft, Home } from "lucide-react";
import { useLanguage } from "@/components/layout/LanguageProvider";
import ThemeToggle from "@/components/layout/ThemeToggle";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import Button from "@/components/ui/Button";

export default function NotFound() {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0.01 : 0.35 }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background text-foreground px-4 text-center"
    >
      <div className="absolute right-4 top-4 flex items-center gap-1 sm:right-6 sm:top-6">
        <LanguageSwitcher />
        <ThemeToggle />
      </div>

      <p className="mb-6 font-display text-6xl md:text-8xl tracking-tight tabular-nums text-foreground/90">
        404
      </p>

      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-[var(--radius)] bg-muted">
        <FileQuestion className="h-7 w-7 text-muted-foreground" aria-hidden />
      </div>

      <h1 className="font-display text-2xl md:text-3xl tracking-tight mb-3">
        {t("notFoundTitle")}
      </h1>
      <p className="mb-8 max-w-sm text-muted-foreground leading-relaxed">
        {t("notFoundDescription")}
      </p>

      <div className="flex flex-col sm:flex-row gap-3">
        <Button href="/" variant="primary" size="md">
          <Home className="h-4 w-4" aria-hidden />
          {t("backHome")}
        </Button>
        <Button
          type="button"
          variant="secondary"
          size="md"
          onClick={() => window.history.back()}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          {t("goBack")}
        </Button>
      </div>

      <Link
        href="/contact"
        className="mt-6 text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
      >
        {t("contact")}
      </Link>
    </motion.div>
  );
}
