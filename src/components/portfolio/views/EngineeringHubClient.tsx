"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SiteShell from "@/components/layout/SiteShell";
import Breadcrumb from "@/components/layout/Breadcrumb";
import TrackProjectsSection from "@/components/sections/TrackProjectsSection";
import { usePortfolioData } from "@/hooks/usePortfolioData";
import { useLanguage } from "@/components/layout/LanguageProvider";
import { localizeProject } from "@/lib/i18n";
import { filterProjectsByTrack } from "@/lib/project-routing";

export default function EngineeringHubClient() {
  const { t, locale } = useLanguage();
  const { data } = usePortfolioData();
  const projects = filterProjectsByTrack(
    data.projects.map((project) => localizeProject(project, locale)),
    "engineering",
  );

  return (
    <SiteShell track="engineering">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-12 relative z-10">
        <div className="space-y-6 mb-4">
          <Breadcrumb
            items={[
              { label: t("home"), href: "/" },
              { label: t("engineering"), href: "/engineering" },
            ]}
          />
          <div className="space-y-3 max-w-2xl">
            <p className="section-label">{t("engineering")}</p>
            <h1 className="section-title text-balance">
              {t("engineeringHubTitle")}
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              {t("engineeringHubIntro")}
            </p>
          </div>
          <Link
            href="/design"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground hover:underline underline-offset-4"
          >
            {t("switchToDesign")}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <TrackProjectsSection track="engineering" projects={projects} />
      </main>
    </SiteShell>
  );
}
