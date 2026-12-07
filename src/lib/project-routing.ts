import { Project, ProjectTrack } from "@/types";

const TRACKS: ProjectTrack[] = ["design", "engineering"];

export function isProjectTrack(value: unknown): value is ProjectTrack {
  return value === "design" || value === "engineering";
}

export function normalizeProjectSlug(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function tracksFromProjectFields(project: Project): ProjectTrack[] {
  const value = (project.discipline || "").toLowerCase();
  if (value.includes("ui") || value.includes("ux") || value.includes("design")) {
    return ["design"];
  }
  return ["engineering"];
}

export function resolveProjectTracks(project: Project): ProjectTrack[] {
  const raw = project.tracks?.filter(isProjectTrack);
  if (raw?.length) return Array.from(new Set(raw));
  return tracksFromProjectFields(project);
}

export function resolveCanonicalTrack(project: Project): ProjectTrack {
  const tracks = resolveProjectTracks(project);
  if (isProjectTrack(project.canonicalTrack) && tracks.includes(project.canonicalTrack)) {
    return project.canonicalTrack;
  }
  return tracks[0] ?? "engineering";
}

export function resolveProjectSlug(project: Project): string {
  const fromField = project.slug ? normalizeProjectSlug(project.slug) : "";
  if (fromField) return fromField;
  return normalizeProjectSlug(project.id) || project.id;
}

export function projectMatchesTrack(
  project: Project,
  track: ProjectTrack,
): boolean {
  return resolveProjectTracks(project).includes(track);
}

export function filterProjectsByTrack(
  projects: Project[],
  track: ProjectTrack,
): Project[] {
  return projects
    .filter((project) => projectMatchesTrack(project, track))
    .sort((a, b) => {
      const ao = a.hubOrder?.[track] ?? a.order;
      const bo = b.hubOrder?.[track] ?? b.order;
      return ao - bo;
    });
}

export function findProjectBySlug(
  projects: Project[],
  slug: string,
): Project | null {
  const target = normalizeProjectSlug(slug);
  if (!target) return null;
  return (
    projects.find((project) => resolveProjectSlug(project) === target) ?? null
  );
}

export function projectHref(project: Project): string {
  return `/${resolveCanonicalTrack(project)}/${resolveProjectSlug(project)}`;
}

export function otherTrack(track: ProjectTrack): ProjectTrack {
  return track === "design" ? "engineering" : "design";
}

export function validateProjectRouting(
  project: Project,
  siblings: Project[],
): string | null {
  const tracks = project.tracks?.filter(isProjectTrack) ?? [];
  if (!tracks.length) {
    return "Select at least one track (design and/or engineering).";
  }

  if (!isProjectTrack(project.canonicalTrack)) {
    return "Canonical track is required.";
  }

  if (!tracks.includes(project.canonicalTrack)) {
    return "Canonical track must be one of the selected tracks.";
  }

  const slug = normalizeProjectSlug(project.slug || project.id);
  if (!slug) {
    return "Slug is required.";
  }

  const duplicate = siblings.find(
    (other) =>
      other.id !== project.id && resolveProjectSlug(other) === slug,
  );
  if (duplicate) {
    return `Slug "${slug}" is already used by "${duplicate.title}".`;
  }

  if (project.relatedSlugs?.some((item) => !normalizeProjectSlug(item))) {
    return "Related slugs must be non-empty URL segments.";
  }

  return null;
}

export function withNormalizedProjectRouting(project: Project): Project {
  const tracks = resolveProjectTracks({
    ...project,
    tracks: project.tracks?.length ? project.tracks : undefined,
  });
  const forcedTracks =
    project.tracks?.filter(isProjectTrack).length
      ? Array.from(new Set(project.tracks.filter(isProjectTrack)))
      : tracks;
  const canonicalTrack = resolveCanonicalTrack({
    ...project,
    tracks: forcedTracks,
  });
  const slug = resolveProjectSlug(project);
  const relatedSlugs = project.relatedSlugs
    ?.map(normalizeProjectSlug)
    .filter(Boolean);

  return {
    ...project,
    tracks: forcedTracks,
    canonicalTrack,
    slug,
    ...(relatedSlugs?.length ? { relatedSlugs } : {}),
  };
}

export { TRACKS as PROJECT_TRACKS };
