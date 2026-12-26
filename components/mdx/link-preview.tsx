import { Card } from "@astryxdesign/core/Card";
import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { ContentImage } from "@/components/content-image";

export type LinkPreviewProps = {
  url: string;
  title: string;
  description: string;
  image?: string;
  siteName?: string;
};

export function LinkPreview({
  url,
  title,
  description,
  image,
  siteName,
}: LinkPreviewProps) {
  return (
    <Card
      className={`mdx-link-preview${image ? " mdx-link-preview--with-image" : ""}`}
      padding={0}
    >
      <Link
        className="mdx-link-preview-link"
        href={url}
        isExternalLink
        color="inherit"
        type="inherit"
        newTabLabel="（在新标签页打开）"
      >
        {image ? (
          <ContentImage
            className="mdx-link-preview-image"
            src={image}
            alt=""
            sizes="(max-width: 600px) 100vw, 180px"
          />
        ) : null}
        <div className="mdx-link-preview-copy">
          {siteName ? (
            <Text as="p" type="supporting" color="secondary" className="mdx-link-preview-site">
              {siteName}
            </Text>
          ) : null}
          <Heading level={3}>{title}</Heading>
          <Text as="p" color="secondary" className="mdx-link-preview-description">
            {description}
          </Text>
          <Text as="p" type="supporting" color="secondary" className="mdx-link-preview-url">
            {url}
          </Text>
        </div>
      </Link>
    </Card>
  );
}
