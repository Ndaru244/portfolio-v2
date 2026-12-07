"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Project } from "@/types";
import { useLanguage } from "@/components/layout/LanguageProvider";
import { projectHref } from "@/lib/project-routing";
import ImageWithFallback from "@/components/ui/ImageWithFallback";

interface Props {
  designProjects: Project[];
  engineeringProjects: Project[];
}

function TrackColumn({
  href,
  label,
  intro,
  projects,
  cta,
  developFirst,
}: {
  href: string;
  label: string;
  intro: string;
  projects: Project[];
  cta: string;
  developFirst?: boolean;
}) {
  const firstRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!developFirst || reduceMotion || !firstRef.current) return;
    const node = firstRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("is-developed");
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [developFirst, reduceMotion]);

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <h3 className="font-display text-2xl tracking-[-0.02em]">{label}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-[42ch]">
          {intro}
        </p>
      </div>
      <ul className="space-y-3">
        {projects.map((project, index) => (
          <li key={project.id}>
            <Link
              href={projectHref(project)}
              className="surface flex gap-3 p-3 group"
            >
              <div
                ref={index === 0 && developFirst ? firstRef : undefined}
                className={`relative h-20 w-24 shrink-0 overflow-hidden bg-muted ui-frame ${
                  index === 0 && developFirst ? "picture-develop" : ""
                } ${reduceMotion && index === 0 && developFirst ? "is-developed" : ""}`}
              >
                <ImageWithFallback
                  src={project.thumbnail}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  sizes="96px"
                  fallbackText="Project"
                />
              </div>
              <div className="min-w-0 flex-1 py-0.5">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">
                  {project.discipline}
                </p>
                <p className="font-medium group-hover:underline underline-offset-4 truncate">
                  {project.title}
                </p>
                <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">
                  {project.overview?.description}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href={href}
        className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground hover:underline underline-offset-4"
      >
        {cta}
        <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
    </div>
  );
}

export default function DualTrackPreview({
  designProjects,
  engineeringProjects,
}: Props) {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      id="doors"
      className="section-spacing"
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: reduceMotion ? 0.01 : 0.4 }}
    >
      <p className="section-label mb-3">{t("featuredProjects")}</p>
      <h2 className="section-title mb-3 max-w-3xl">{t("dualTrackTitle")}</h2>
      <p className="text-muted-foreground mb-8 max-w-[65ch] leading-relaxed">
        {t("dualTrackIntro")}
      </p>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
        <TrackColumn
          href="/design"
          label={t("design")}
          intro={t("designDoorIntro")}
          projects={designProjects}
          cta={t("openDesignHub")}
          developFirst
        />
        <TrackColumn
          href="/engineering"
          label={t("engineering")}
          intro={t("engineeringDoorIntro")}
          projects={engineeringProjects}
          cta={t("openEngineeringHub")}
        />
      </div>
    </motion.section>
  );
}
