"use client";

import { useEffect } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { usePortfolioData } from "@/hooks/usePortfolioData";
import { useLanguage } from "@/components/layout/LanguageProvider";
import { localizeProfile } from "@/lib/i18n";
import { rememberTrack } from "@/lib/site-nav";
import { ProjectTrack } from "@/types";

interface Props {
  track?: ProjectTrack;
  children: React.ReactNode;
}

export default function SiteShell({ track, children }: Props) {
  const { data } = usePortfolioData();
  const { locale, t } = useLanguage();
  const profile = data.profile ? localizeProfile(data.profile, locale) : null;

  useEffect(() => {
    if (track) rememberTrack(track);
  }, [track]);

  return (
    <div
      className="min-h-screen font-sans text-foreground relative overflow-x-hidden"
      data-track={track || undefined}
    >
      <a href="#main-content" className="skip-link">
        {t("skipToContent")}
      </a>
      <Header profile={profile} />
      <div id="main-content">{children}</div>
      <Footer profile={profile} />
    </div>
  );
}
