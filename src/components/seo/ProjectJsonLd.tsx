import { Project, ProjectTrack } from "@/types";
import { toSafeJsonLd } from "@/lib/sanitize-firestore";
import { projectHref, resolveCanonicalTrack } from "@/lib/project-routing";
import { SEO_DATA } from "@/lib/seed-data";

interface ProjectJsonLdProps {
  project: Project;
  hubTrack?: ProjectTrack;
}

export default function ProjectJsonLd({
  project,
  hubTrack,
}: ProjectJsonLdProps) {
  const track = hubTrack || resolveCanonicalTrack(project);
  const pageUrl = `${SEO_DATA.canonicalBase}${projectHref(project)}`;
  const image = project.thumbnail?.startsWith("http")
    ? project.thumbnail
    : project.thumbnail
      ? `${SEO_DATA.canonicalBase}${project.thumbnail}`
      : undefined;

  const base = {
    "@context": "https://schema.org",
    name: project.title,
    description: project.overview?.description,
    image,
    url: pageUrl,
    author: {
      "@type": "Person",
      name: "Ndaru Langgeng Santosa",
    },
    creator: {
      "@type": "Person",
      name: "Ndaru Langgeng Santosa",
    },
  };

  const schema =
    track === "engineering"
      ? {
          ...base,
          "@type": "SoftwareSourceCode",
          programmingLanguage: project.techStack?.map((item) => item.name),
          codeRepository: project.links?.github || undefined,
          about: `${project.industry} / ${project.discipline}`,
        }
      : {
          ...base,
          "@type": "CreativeWork",
          genre: `${project.industry} / ${project.discipline}`,
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": pageUrl,
          },
        };

  return (
    <script
      id="json-ld-project"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: toSafeJsonLd(schema) }}
    />
  );
}
