import { MetadataRoute } from "next";
import { getProjects } from "@/repositories";
import { PROJECTS_DATA, SEO_DATA } from "@/lib/seed-data";
import { projectHref } from "@/lib/project-routing";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SEO_DATA.canonicalBase;
  let projects = PROJECTS_DATA.map((p) => p.data);

  try {
    const remote = await getProjects();
    if (remote.length) projects = remote;
  } catch {
    // fallback to seed
  }

  const projectUrls = projects.map((project) => ({
    url: `${baseUrl}${projectHref(project)}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const hubs = ["/design", "/engineering", "/about", "/contact"].map(
    (path) => ({
      url: `${baseUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    }),
  );

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 1.0,
    },
    ...hubs,
    ...projectUrls,
  ];
}
