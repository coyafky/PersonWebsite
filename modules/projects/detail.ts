import { extractHeadings } from "@/lib/content/headings";
import { buildUrl } from "@/lib/metadata";
import type { ProjectPost } from "@/lib/content/schemas";
import { getProjectDetailPosts } from "./service.ts";

export async function getProjectDetailView(
  project: ProjectPost,
  allProjects: ProjectPost[],
) {
  const trimmedBody = project.body.trimStart();
  const titleLine = `# ${project.title}`;
  const body =
    trimmedBody.split(/\r?\n/, 1)[0] === titleLine
      ? trimmedBody.slice(titleLine.length).trimStart()
      : project.body;
  const headings = extractHeadings(body);
  const url = buildUrl(`/projects/${project.slug}`);
  const detailPosts = await getProjectDetailPosts(project);

  let seriesPrev = null;
  let seriesNext = null;
  if (project.series) {
    const seriesProjects = allProjects
      .filter((p) => p.series === project.series)
      .sort((a, b) => (a.seriesOrder ?? 0) - (b.seriesOrder ?? 0));
    const idx = seriesProjects.findIndex((p) => p.slug === project.slug);
    if (idx > 0) {
      seriesPrev = {
        title: seriesProjects[idx - 1].title,
        slug: `/projects/${seriesProjects[idx - 1].slug}`,
        date: seriesProjects[idx - 1].date,
      };
    }
    if (idx < seriesProjects.length - 1) {
      seriesNext = {
        title: seriesProjects[idx + 1].title,
        slug: `/projects/${seriesProjects[idx + 1].slug}`,
        date: seriesProjects[idx + 1].date,
      };
    }
  }

  const postIdx = allProjects.findIndex((p) => p.slug === project.slug);
  const prevPost = postIdx > 0 ? allProjects[postIdx - 1] : undefined;
  const nextPost =
    postIdx < allProjects.length - 1 ? allProjects[postIdx + 1] : undefined;

  return {
    project,
    body,
    headings,
    url,
    detailPosts,
    seriesPrev,
    seriesNext,
    prevPost,
    nextPost,
  };
}

export type ProjectDetailView = Awaited<ReturnType<typeof getProjectDetailView>>;
