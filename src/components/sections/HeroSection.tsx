"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MapPin } from "lucide-react";
import Button from "@/components/ui/Button";
import { Profile } from "@/types";
import { useLanguage } from "@/components/layout/LanguageProvider";
import ResumeModal from "@/components/portfolio/ResumeModal";

interface Props {
  profile: Profile;
}

export default function HeroSection({ profile }: Props) {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <section id="hero" className="mb-10 md:mb-12">
      <motion.div
        data-enter
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduceMotion ? 0.01 : 0.45,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="space-y-5 max-w-3xl border-l-[3px] border-l-[var(--accent)] pl-5 sm:pl-6"
      >
        <p className="section-label">{profile.status}</p>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-[-0.026em]">
          {profile.name}
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-[48ch]">
          {profile.bio_short || profile.role}
        </p>
        <p className="text-sm text-muted-foreground inline-flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden />
          {profile.location}
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Button href="/contact" variant="primary" size="md">
            {t("contact")}
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={() => setResumeOpen(true)}
          >
            {t("resume")}
          </Button>
        </div>
      </motion.div>
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
