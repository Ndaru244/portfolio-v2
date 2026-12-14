import { notFound, redirect } from "next/navigation";
import Header from "@/components/layout/Header";
import SkipLink from "@/components/layout/SkipLink";
import Footer from "@/components/layout/Footer";
import ProjectClientView from "@/components/portfolio/views/ProjectClientView";
import { getProfile, getProjectBySlug, getProjects } from "@/repositories";
import { SEO_DATA } from "@/lib/seed-data";
import { localizeProject } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo-metadata";
import {
  filterProjectsByTrack,
  projectHref,
  projectMatchesTrack,
  resolveCanonicalTrack,
  resolveProjectSlug,
} from "@/lib/project-routing";
import { adjacentInTrack } from "@/lib/project-page";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const projects = await getProjects();
  return filterProjectsByTrack(projects, "design")
    .filter((project) => resolveCanonicalTrack(project) === "design")
    .map((project) => ({ slug: resolveProjectSlug(project) }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project || !projectMatchesTrack(project, "design")) {
    return { title: "Project Not Found" };
  }
  const href = projectHref(project);
  if (resolveCanonicalTrack(project) !== "design") {
    return { alternates: { canonical: href } };
  }
  const localized = localizeProject(project, "en");
  return buildPageMetadata({
    title: `${localized.title}: Design Case Study`,
    description: localized.overview?.description || SEO_DATA.description,
    path: href,
    image: localized.thumbnail,
    type: "article",
  });
}

export default async function DesignProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const [project, profile, projects] = await Promise.all([
    getProjectBySlug(slug),
    getProfile(),
    getProjects(),
  ]);

  if (!project || !projectMatchesTrack(project, "design")) return notFound();

  if (resolveCanonicalTrack(project) !== "design") {
    redirect(projectHref(project));
  }

  const { previous, next } = adjacentInTrack(projects, project, "design");

  return (
    <div
      className="min-h-screen font-sans text-foreground overflow-x-hidden relative"
      data-track="design"
    >
      <SkipLink />
      <Header profile={profile} />
      <ProjectClientView
        project={project}
        hubTrack="design"
        previousProject={previous}
        nextProject={next}
      />
      <Footer profile={profile} />
    </div>
  );
}
