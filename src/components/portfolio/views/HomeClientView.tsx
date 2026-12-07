"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HashRedirect from "@/components/layout/HashRedirect";
import HeroSection from "@/components/sections/HeroSection";
import DualTrackPreview from "@/components/sections/DualTrackPreview";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import Loader from "@/components/ui/Loader";
import JsonLd from "@/components/seo/JsonLd";
import { usePortfolioData } from "@/hooks/usePortfolioData";
import { useLanguage } from "@/components/layout/LanguageProvider";
import { localizeProfile, localizeProject } from "@/lib/i18n";
import { filterProjectsByTrack } from "@/lib/project-routing";

export default function HomeClientView() {
  const { data, loading, isRefetching } = usePortfolioData();
  const { locale, t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const profile = data.profile ? localizeProfile(data.profile, locale) : null;
  const projects = data.projects.map((project) =>
    localizeProject(project, locale),
  );
  const designProjects = filterProjectsByTrack(projects, "design").slice(0, 3);
  const engineeringProjects = filterProjectsByTrack(
    projects,
    "engineering",
  ).slice(0, 3);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.hash === "#experience") {
      document.getElementById("about")?.scrollIntoView();
    }
  }, [profile]);

  return (
    <div className="min-h-screen font-sans text-foreground selection:bg-primary selection:text-primary-foreground relative overflow-x-hidden">
      <HashRedirect />
      <a href="#main-content" className="skip-link">
        {t("skipToContent")}
      </a>
      {profile && <JsonLd profile={profile} />}
      <AnimatePresence mode="wait">
        {loading && !profile && (
          <motion.div
            key="loader"
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: reduceMotion ? 0.1 : 0.35 }}
            className="fixed inset-0 z-[9999] bg-background"
          >
            <Loader />
          </motion.div>
        )}
      </AnimatePresence>

      {isRefetching && (
        <div
          className="fixed top-0 left-0 w-full h-0.5 z-[100] bg-primary origin-left animate-pulse"
          role="status"
          aria-label={t("loadingProgress")}
        />
      )}

      <Header profile={profile} />

      {profile && (
        <main id="main-content" className="relative z-10 pb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28">
            <HeroSection profile={profile} />
            <DualTrackPreview
              designProjects={designProjects}
              engineeringProjects={engineeringProjects}
            />
            <AboutSection profile={profile} />
            <ContactSection profile={profile} />
          </div>
        </main>
      )}

      <Footer profile={profile} />
    </div>
  );
}
