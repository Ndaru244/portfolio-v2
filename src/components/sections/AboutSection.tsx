"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Profile } from "@/types";
import { useLanguage } from "@/components/layout/LanguageProvider";

interface Props {
  profile: Profile;
  heading?: "h1" | "h2";
}

export default function AboutSection({ profile, heading: Heading = "h2" }: Props) {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      id="about"
      className="section-spacing"
      initial={Heading === "h1" && !reduceMotion ? { y: 12 } : false}
      animate={{ y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <p className="section-label mb-3">{t("about")}</p>
      <Heading className="section-title text-balance mb-5 max-w-3xl">
        {t("aboutTitle")}
      </Heading>
      <p className="text-muted-foreground leading-relaxed text-base md:text-lg max-w-[65ch]">
        {profile.bio_long}
      </p>
    </motion.section>
  );
}
