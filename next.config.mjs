import createMDX from "@next/mdx";

const withMDX = createMDX({
  extension: /\.mdx?$/,
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [60, 75],
  },
  async redirects() {
    return [
      { source: "/about", destination: "/", permanent: true },
      { source: "/career", destination: "/", permanent: true },
      { source: "/diary", destination: "/blog", permanent: true },
      { source: "/diary/:slug", destination: "/blog", permanent: true },
      { source: "/weekly", destination: "/blog", permanent: true },
      { source: "/weekly/:slug", destination: "/blog", permanent: true },
      { source: "/learning", destination: "/columns", permanent: true },
      { source: "/learning/:path*", destination: "/columns", permanent: true },
      { source: "/book-list", destination: "/columns", permanent: true },
      { source: "/book-list/:path*", destination: "/columns", permanent: true },
      { source: "/course-list", destination: "/columns", permanent: true },
      { source: "/course-list/:path*", destination: "/columns", permanent: true },
      { source: "/notes", destination: "/columns", permanent: true },
      { source: "/notes/:path*", destination: "/columns", permanent: true },
      { source: "/research/roles", destination: "/research", permanent: true },
    ];
  },
};

export default withMDX(nextConfig);
