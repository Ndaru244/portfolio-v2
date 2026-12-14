"use client";

import SiteShell from "@/components/layout/SiteShell";
import Breadcrumb from "@/components/layout/Breadcrumb";
import AboutSection from "@/components/sections/AboutSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import CertificatesSection from "@/components/sections/CertificatesSection";
import { usePortfolioData } from "@/hooks/usePortfolioData";
import { useLanguage } from "@/components/layout/LanguageProvider";
import {
  localizeCertificate,
  localizeExperience,
  localizeProfile,
} from "@/lib/i18n";

export default function AboutHubClient() {
  const { t, locale } = useLanguage();
  const { data } = usePortfolioData();
  const profile = data.profile ? localizeProfile(data.profile, locale) : null;
  const experience = data.experience.map((item) =>
    localizeExperience(item, locale),
  );
  const certificates = data.certificates.map((item) =>
    localizeCertificate(item, locale),
  );
  const showCertificates = Boolean(data.settings?.showCertificates);

  if (!profile) return null;

  return (
    <SiteShell>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-12 relative z-10">
        <Breadcrumb
          items={[
            { label: t("home"), href: "/" },
            { label: t("about"), href: "/about" },
          ]}
          className="mb-8"
        />
        <AboutSection profile={profile} heading="h1" />
        <ExperienceSection experience={experience} />
        {showCertificates ? (
          <CertificatesSection certificates={certificates} />
        ) : null}
      </main>
    </SiteShell>
  );
}
