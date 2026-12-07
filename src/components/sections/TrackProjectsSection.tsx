"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Github } from "@/components/icons/BrandIcons";
import ImageWithFallback from "@/components/ui/ImageWithFallback";
import { Project, ProjectTrack } from "@/types";
import { useLanguage } from "@/components/layout/LanguageProvider";
import {
  otherTrack,
  projectHref,
  resolveCanonicalTrack,
  resolveProjectTracks,
} from "@/lib/project-routing";

interface Props {
  track: ProjectTrack;
  projects: Project[];
}

export default function TrackProjectsSection({ track, projects }: Props) {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();
  if (!projects.length) return null;

  return (
    <section className="section-spacing">
      <p className="section-label mb-3">{t("selectedWork")}</p>
      <h2 className="section-title mb-8">{t("projectsTitle")}</h2>
      <div className="grid grid-cols-1 gap-8 md:gap-10">
        {projects.map((project, i) => {
          const href = projectHref(project);
          const tracks = resolveProjectTracks(project);
          const isBoth = tracks.length > 1;
          const canonical = resolveCanonicalTrack(project);

          return (
            <motion.article
              key={project.id}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: reduceMotion ? 0 : i * 0.04,
                duration: reduceMotion ? 0.01 : 0.35,
              }}
              className="bento-card"
            >
              <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
                <Link
                  href={href}
                  className="relative min-h-52 md:min-h-full bg-muted ui-frame border-0 md:rounded-none overflow-hidden"
                >
                  <ImageWithFallback
                    src={project.thumbnail}
                    alt={project.title}
                    fill
                    className="object-cover object-top transition-transform duration-300 hover:scale-[1.02]"
                    sizes="(max-width: 768px) 100vw, 45vw"
                    fallbackText="Project"
                  />
                </Link>
                <div className="p-5 sm:p-7 space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <span className="badge">{project.industry}</span>
                    <span className="badge">{project.discipline}</span>
                    {isBoth && (
                      <span className="badge">{t("bothTracksBadge")}</span>
                    )}
                  </div>
                  <Link href={href} className="group inline-flex items-start gap-2">
                    <h3 className="font-display text-2xl sm:text-3xl tracking-[-0.02em] group-hover:underline underline-offset-4">
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      className="w-4 h-4 mt-2 shrink-0 text-muted-foreground"
                      aria-hidden
                    />
                  </Link>

                  {track === "design" ? (
                    <div className="space-y-3 text-sm leading-relaxed">
                      {project.role && (
                        <p>
                          <span className="font-medium text-foreground">
                            {t("role")}:{" "}
                          </span>
                          <span className="text-muted-foreground">
                            {project.role}
                          </span>
                        </p>
                      )}
                      {project.problem && (
                        <p>
                          <span className="font-medium text-foreground">
                            {t("problem")}:{" "}
                          </span>
                          <span className="text-muted-foreground line-clamp-3">
                            {project.problem}
                          </span>
                        </p>
                      )}
                      {project.solution && (
                        <p>
                          <span className="font-medium text-foreground">
                            {t("process")}:{" "}
                          </span>
                          <span className="text-muted-foreground line-clamp-3">
                            {project.solution}
                          </span>
                        </p>
                      )}
                      {project.impact?.[0] && (
                        <p>
                          <span className="font-medium text-foreground">
                            {t("outcome")}:{" "}
                          </span>
                          <span className="text-muted-foreground">
                            {project.impact[0].value}
                            {project.impact[0].label
                              ? ` · ${project.impact[0].label}`
                              : ""}
                          </span>
                        </p>
                      )}
                      {project.lessonsLearned && (
                        <p>
                          <span className="font-medium text-foreground">
                            {t("lessonsLearned")}:{" "}
                          </span>
                          <span className="text-muted-foreground line-clamp-2">
                            {project.lessonsLearned}
                          </span>
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-3 text-sm leading-relaxed">
                      {project.engineeringDecision && (
                        <p>
                          <span className="font-medium text-foreground">
                            {t("designArchitecture")}:{" "}
                          </span>
                          <span className="text-muted-foreground line-clamp-3">
                            {project.engineeringDecision}
                          </span>
                        </p>
                      )}
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack?.slice(0, 6).map((tech) => (
                          <span key={tech.id} className="badge">
                            {tech.name}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-3 pt-1">
                        {project.links?.github && (
                          <a
                            href={project.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-11 items-center gap-1 text-muted-foreground hover:text-foreground"
                          >
                            <Github className="w-3.5 h-3.5" aria-hidden />
                            GitHub
                          </a>
                        )}
                        {project.links?.live && (
                          <a
                            href={project.links.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-11 items-center gap-1 text-muted-foreground hover:text-foreground"
                          >
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden />
                            {t("liveDemo")}
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                  {isBoth && canonical !== track && (
                    <p className="text-xs text-muted-foreground">
                      {t("canonicalNote")}{" "}
                      <Link
                        href={`/${otherTrack(track)}`}
                        className="underline underline-offset-2 hover:text-foreground"
                      >
                        {otherTrack(track) === "design"
                          ? t("design")
                          : t("engineering")}
                      </Link>
                    </p>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
