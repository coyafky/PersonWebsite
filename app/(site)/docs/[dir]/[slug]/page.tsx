import { ArticleLayout } from "@/components/article-layout";
import { MdxContent } from "@/components/mdx-content";
import { extractHeadings } from "@/lib/content/headings";
import { getPublicDoc, getPublicDocs } from "@/lib/docs-reader";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ dir: string; slug: string }> };
export async function generateStaticParams() {
  return (await getPublicDocs()).map((doc) => { const [, , dir, slug] = doc.url.split("/"); return { dir, slug }; });
}
export default async function PublicDocPage({ params }: Props) {
  const { dir, slug } = await params;
  const doc = await getPublicDoc(dir, slug);
  if (!doc) notFound();
  return <ArticleLayout headings={extractHeadings(doc.body)}><article className="article-shell"><header className="article-header"><span>项目文档</span><h1>{doc.title}</h1><p>{doc.summary}</p></header><MdxContent source={doc.body} /></article></ArticleLayout>;
}
