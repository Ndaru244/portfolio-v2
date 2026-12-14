"use client";

import SiteShell from "@/components/layout/SiteShell";
import Breadcrumb from "@/components/layout/Breadcrumb";
import ContactSection from "@/components/sections/ContactSection";
import { usePortfolioData } from "@/hooks/usePortfolioData";
import { useLanguage } from "@/components/layout/LanguageProvider";
import { localizeProfile } from "@/lib/i18n";

export default function ContactHubClient() {
  const { t, locale } = useLanguage();
  const { data } = usePortfolioData();
  const profile = data.profile ? localizeProfile(data.profile, locale) : null;

  if (!profile) return null;

  return (
    <SiteShell>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-12 relative z-10">
        <Breadcrumb
          items={[
            { label: t("home"), href: "/" },
            { label: t("contact"), href: "/contact" },
          ]}
          className="mb-8"
        />
        <ContactSection profile={profile} heading="h1" />
      </main>
    </SiteShell>
  );
}
