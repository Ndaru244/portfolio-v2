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
  projects,
  cta,
  developFirst,
}: {
  href: string;
  label: string;
  projects: Project[];
  cta: string;
  developFirst?: boolean;
}) {
  const firstRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();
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
    <div className="min-w-0">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-3">
        <h3 className="font-display text-2xl sm:text-3xl">{label}</h3>
        <Link
          href={href}
          aria-label={cta}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent hover:underline underline-offset-4"
        >
          {t("viewAll")}
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
      <ul className="divide-y divide-border">
        {projects.map((project, index) => (
          <li key={project.id}>
            <Link
              href={projectHref(project)}
              className={
                index === 0 ? "group block pb-5" : "group flex items-center gap-4 py-4"
              }
            >
              <div
                ref={index === 0 && developFirst ? firstRef : undefined}
                className={`relative ui-frame aspect-[2/1] ${index === 0 ? "mb-4" : "w-24 sm:w-32 shrink-0"} ${
                  index === 0 && developFirst ? "picture-develop" : ""
                } ${reduceMotion && index === 0 && developFirst ? "is-developed" : ""}`}
              >
                <ImageWithFallback
                  src={project.thumbnail}
                  alt=""
                  fill
                  className="object-cover object-top transition-transform duration-200 group-hover:scale-[1.02]"
                  sizes={index === 0 ? "(min-width: 768px) 50vw, 100vw" : "128px"}
                  loading={index === 0 ? "eager" : "lazy"}
                  fallbackText={project.title}
                />
              </div>
              <div className="min-w-0 flex-1">
                <p
                  className={`font-medium group-hover:underline underline-offset-4 ${index === 0 ? "text-xl" : "text-base"}`}
                >
                  {project.title}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {project.industry}
                </p>
                {(project.summary || project.role || project.impact?.[0]?.value) && (
                  <p className="text-sm text-muted-foreground/90 mt-1.5 leading-snug line-clamp-2">
                    {project.summary ||
                      [project.role, project.impact?.[0]?.value]
                        .filter(Boolean)
                        .join(" — ")}
                  </p>
                )}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function DualTrackPreview({
  designProjects,
  engineeringProjects,
}: Props) {
  const { t } = useLanguage();
  return (
    <motion.section
      id="doors"
      className="section-spacing pt-6 sm:pt-9"
    >
      <h2 className="sr-only">{t("featuredProjects")}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        <TrackColumn
          href="/design"
          label={t("design")}
          projects={designProjects}
          cta={t("openDesignHub")}
          developFirst
        />
        <TrackColumn
          href="/engineering"
          label={t("engineering")}
          projects={engineeringProjects}
          cta={t("openEngineeringHub")}
        />
      </div>
    </motion.section>
  );
}
