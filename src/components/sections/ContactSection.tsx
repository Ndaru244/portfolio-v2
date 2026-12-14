"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import ImageWithFallback from "@/components/ui/ImageWithFallback";
import { Profile } from "@/types";
import { useLanguage } from "@/components/layout/LanguageProvider";

interface Props {
  profile: Profile;
  heading?: "h1" | "h2";
}

export default function ContactSection({ profile, heading: Heading = "h2" }: Props) {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      id="contact"
      className="mb-4"
      initial={Heading === "h1" && !reduceMotion ? { y: 12 } : false}
      animate={{ y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="bg-muted rounded-[var(--radius)] p-8 md:p-12 grid gap-8 lg:grid-cols-2 lg:items-center">
        <div className="space-y-5 text-center lg:text-left">
          <p className="section-label">{t("contact")}</p>
          <Heading className="section-title text-balance max-w-xl mx-auto lg:mx-0">
            {t("contactTitle")}
          </Heading>
          <p className="text-muted-foreground max-w-md mx-auto lg:mx-0 leading-relaxed">
            {t("contactDescription")}
          </p>
          <p className="text-sm text-muted-foreground max-w-md mx-auto lg:mx-0 leading-relaxed">
            {t("contactHybridNote")}
          </p>
          <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-1">
            {profile.socials.email && (
              <Button href={profile.socials.email} variant="primary" size="lg">
                <Mail className="w-4 h-4" aria-hidden />
                {t("emailMe")}
              </Button>
            )}
            {profile.socials.phone && (
              <Button href={profile.socials.phone} variant="secondary" size="lg">
                <Phone className="w-4 h-4" aria-hidden />
                {t("call")}
              </Button>
            )}
          </div>
        </div>
        <div className="ui-frame relative aspect-[1000/493]">
          <ImageWithFallback
            src="/assets/img/preview/solvera-userflow.webp"
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 1023px) 100vw, 45vw"
          />
        </div>
      </div>
    </motion.section>
  );
}
