import { notFound, redirect } from "next/navigation";
import { getProjectById, getProjectIds } from "@/repositories";
import { projectHref } from "@/lib/project-routing";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams(): Promise<{ id: string }[]> {
  try {
    const ids = await getProjectIds();
    if (ids.length) return ids.map((id) => ({ id }));
  } catch (error) {
    console.error("Error generating params:", error);
  }
  const { PROJECTS_DATA } = await import("@/lib/seed-data");
  return PROJECTS_DATA.map((p) => ({ id: p.id }));
}

export default async function LegacyProjectRedirectPage({ params }: PageProps) {
  const { id } = await params;
  const project = await getProjectById(id);
  if (!project) return notFound();
  redirect(projectHref(project));
}
