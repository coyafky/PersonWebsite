import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { remarkStaticProps } from "@/lib/mdx-static-props";
import { mdxComponents } from "@/components/mdx/mdx-components";

const prettyCodeOptions = {
  theme: "github-light",
  keepBackground: false,
};

export async function MdxContent({ source }: { source: string }) {
  return (
    <div className="markdown-body">
      <MDXRemote
        source={source}
        components={mdxComponents}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkGfm, remarkStaticProps],
            rehypePlugins: [
              [rehypePrettyCode, prettyCodeOptions],
              rehypeSlug,
              [
                rehypeAutolinkHeadings,
                {
                  behavior: "wrap",
                  properties: { className: ["heading-anchor"] },
                  test: "h2, h3",
                },
              ],
            ],
          },
        }}
      />
    </div>
  );
}
