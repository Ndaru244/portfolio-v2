"use client";

import Link from "next/link";
import { ArrowUp, Mail, Phone } from "lucide-react";
import {
  Dribbble,
  Github,
  Linkedin,
  type BrandIcon,
} from "@/components/icons/BrandIcons";
import { Profile, Socials } from "@/types";
import { useLanguage } from "./LanguageProvider";
import Button from "@/components/ui/Button";
import { FOOTER_NAV } from "@/lib/site-nav";

interface Props {
  profile: Profile | null;
}

const SOCIAL_ICONS: Partial<Record<keyof Socials, BrandIcon>> = {
  linkedin: Linkedin,
  github: Github,
  dribbble: Dribbble,
};

const FOOTER_SOCIALS: (keyof Socials)[] = ["linkedin", "github", "dribbble"];

const formatPhoneNumber = (link: string | undefined | null) => {
  if (!link) return "";

  const cleanNumber = link.replace(/\D/g, "");
  const match = cleanNumber.match(/^(62)(\d{3})(\d{4})(\d+)$/);

  if (match) {
    return `(+${match[1]}) ${match[2]}-${match[3]}-${match[4]}`;
  }

  return cleanNumber;
};

export default function Footer({ profile }: Props) {
  const { t } = useLanguage();
  const socials = (profile?.socials || {}) as Socials;

  const safeName = profile?.name || "Ndaru L Santosa";
  const safeEmailLink = socials?.email || "";
  const safePhoneLink = socials?.phone || "";

  const displayEmail = safeEmailLink
    ? safeEmailLink.replace("mailto:", "")
    : t("emailUnavailable");
  const displayPhone = safePhoneLink
    ? formatPhoneNumber(safePhoneLink)
    : t("phoneUnavailable");

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-24 md:mt-28 border-t border-border bg-background text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr] gap-10 md:gap-14 mb-12">
          <div className="space-y-4 max-w-sm">
            <p className="font-display text-2xl tracking-[-0.02em]">Ndaru</p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t("footerDescription")}
            </p>
            <div className="flex items-center gap-1 pt-1">
              {FOOTER_SOCIALS.map((key) => {
                const url = socials[key];
                const Icon = SOCIAL_ICONS[key];
                if (!url || !Icon) return null;
                const label = key.charAt(0).toUpperCase() + key.slice(1);
                return (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 w-11 items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                    aria-label={label}
                  >
                    <Icon className="w-4 h-4" aria-hidden />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground mb-4">
              {t("explore")}
            </p>
            <ul className="space-y-1">
              {FOOTER_NAV.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-sm text-foreground/90 hover:text-foreground transition-colors"
                  >
                    {t(item.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground mb-4">
              {t("contact")}
            </p>
            <ul className="space-y-1 text-sm">
              <li>
                <a
                  href={safeEmailLink || undefined}
                  className="inline-flex min-h-11 items-center gap-2 break-all text-foreground/90 hover:text-foreground transition-colors"
                  {...(safeEmailLink
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : { "aria-disabled": true })}
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden />
                  {displayEmail}
                </a>
              </li>
              <li>
                <a
                  href={safePhoneLink || undefined}
                  className="inline-flex min-h-11 items-center gap-2 text-foreground/90 hover:text-foreground transition-colors"
                  {...(safePhoneLink
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : { "aria-disabled": true })}
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden />
                  {displayPhone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-border flex flex-col-reverse sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground text-center sm:text-left">
            © {new Date().getFullYear()} {safeName}
          </p>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={scrollToTop}
            className="gap-2"
          >
            {t("backToTop")}
            <ArrowUp className="w-3.5 h-3.5" aria-hidden />
          </Button>
        </div>
      </div>
    </footer>
  );
}
