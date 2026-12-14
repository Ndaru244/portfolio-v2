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
    <section id="hero" className="border-b border-border pb-9 sm:py-10 lg:pb-14">
      <motion.div
        data-enter
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduceMotion ? 0.01 : 0.45,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="grid gap-5 lg:grid-cols-2 lg:gap-12 lg:items-center"
      >
        <div className="space-y-5">
          <div className="flex items-center gap-4">
            {profile.avatar_url && (
              <motion.img
                key={profile.avatar_url}
                src={profile.avatar_url}
                alt=""
                width={64}
                height={64}
                fetchPriority="high"
                className="size-14 sm:size-16 rounded-full object-cover"
                onError={(event) => {
                  event.currentTarget.hidden = true;
                }}
              />
            )}
            <div className="space-y-1 text-sm">
              <p className="font-medium text-accent">{profile.status}</p>
              <p className="flex items-center gap-1.5 text-muted-foreground">
                <MapPin className="size-3.5 shrink-0" aria-hidden />
                {profile.location}
              </p>
            </div>
          </div>
          <h1 className="font-display text-balance text-[clamp(2.25rem,11.5vw,3.75rem)] lg:text-[clamp(3.5rem,5.5vw,4.5rem)] leading-[1.05]">
            {profile.name}{" "}
            <span className="mt-3 block font-sans text-lg sm:text-2xl font-medium leading-snug">
              {profile.role}
            </span>
          </h1>
        </div>
        <div className="space-y-3">
          <p className="text-balance text-base sm:text-lg text-muted-foreground leading-relaxed max-w-[48ch]">
            {profile.bio_short}
          </p>
          <div className="flex gap-3 pt-3">
            <Button href="/contact" variant="primary" size="md" className="flex-1 sm:flex-none">
              {t("contact")}
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="md"
              className="flex-1 sm:flex-none"
              onClick={() => setResumeOpen(true)}
            >
              {t("resume")}
            </Button>
          </div>
        </div>
      </motion.div>
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
