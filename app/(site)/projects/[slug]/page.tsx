import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContentBySlug } from "@/lib/content";
import { getProjectPosts } from "@/modules/projects/service";
import { getProjectDetailView } from "@/modules/projects/detail";
import { ProjectArticle } from "@/modules/projects/components/project-article";
import { articleMetadata } from "@/lib/metadata";

type SlugPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const projects = await getProjectPosts();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: SlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getContentBySlug("projects", slug);

  if (!project) {
    return {};
  }

  return articleMetadata({ ...project, path: "projects" });
}

export default async function ProjectDetailPage({ params }: SlugPageProps) {
  const { slug } = await params;
  const [project, allProjects] = await Promise.all([
    getContentBySlug("projects", slug),
    getProjectPosts(),
  ]);

  if (!project) {
    notFound();
  }

  const view = await getProjectDetailView(project, allProjects);
  return <ProjectArticle view={view} />;
}
