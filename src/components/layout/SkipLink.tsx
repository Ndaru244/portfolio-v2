"use client";

import { useLanguage } from "@/components/layout/LanguageProvider";

export default function SkipLink() {
  const { t } = useLanguage();
  return (
    <a href="#main-content" className="skip-link">
      {t("skipToContent")}
    </a>
  );
}
