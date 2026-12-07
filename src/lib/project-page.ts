import { Locale, Project, ProjectTrack } from "@/types";
import {
  filterProjectsByTrack,
  projectHref,
  resolveCanonicalTrack,
  resolveProjectSlug,
} from "@/lib/project-routing";
import { AdjacentProjectLink } from "@/components/portfolio/views/ProjectClientView";

export function toAdjacentLink(
  project?: Project | null,
): AdjacentProjectLink | null {
  if (!project) return null;
  return {
    id: project.id,
    title: project.title,
    href: projectHref(project),
    titles: {
      en: project.translations?.en?.title || project.title,
      id: project.translations?.id?.title || project.title,
    },
  };
}

export function adjacentInTrack(
  projects: Project[],
  current: Project,
  track: ProjectTrack,
): { previous: AdjacentProjectLink | null; next: AdjacentProjectLink | null } {
  const ordered = filterProjectsByTrack(projects, track).filter(
    (project) => resolveCanonicalTrack(project) === track,
  );
  const index = ordered.findIndex(
    (project) =>
      project.id === current.id ||
      resolveProjectSlug(project) === resolveProjectSlug(current),
  );
  return {
    previous: index > 0 ? toAdjacentLink(ordered[index - 1]) : null,
    next:
      index >= 0 && index < ordered.length - 1
        ? toAdjacentLink(ordered[index + 1])
        : null,
  };
}

export function projectPageUrl(project: Project, locale?: Locale): string {
  void locale;
  return projectHref(project);
}
