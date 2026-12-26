import { createElement, type ComponentType, type ReactNode } from "react";
import { decodeStaticProps } from "@/lib/mdx-static-props";
import { Callout } from "@/components/callout";
import { Timeline } from "@/components/timeline";
import { Tab, Tabs } from "@/components/tabs";
import { Tweet } from "@/components/tweet-embed";
import { YouTube } from "@/components/youtube-embed";
import { VideoPreview } from "@/components/video-preview";
import { HierarchyDemo } from "@/components/hierarchy-demo";
import { Mermaid } from "@/components/mermaid";
import { VisualDnaBuilder } from "@/components/visual-dna-builder";
import { VisualStorytellingFramework } from "@/components/visual-storytelling-framework";
import {
  ImageCaptionGrid,
  ImageCaptionItem,
} from "@/components/image-caption-grid";
import { ImageTextList, ImageTextItem } from "@/components/image-text-list";
import { LightingDirectionCarousel } from "@/components/lighting-direction-carousel";
import { Accordion } from "@/components/mdx/accordion";
import { CodeTabs } from "@/components/mdx/code-tabs";
import { FileTree } from "@/components/mdx/file-tree";
import { Terminal } from "@/components/mdx/terminal";
import { GitHubCard } from "@/components/mdx/github-card";
import { LinkPreview } from "@/components/mdx/link-preview";
import {
  CodeBlock,
  MdxBlockquote,
  MdxHeading,
  MdxImage,
  MdxInlineCode,
  MdxLink,
  MdxTable,
} from "./mdx-elements";

function withStaticProps<P extends object>(Component: ComponentType<P>) {
  return function StaticProps(props: P) {
    return createElement(Component, decodeStaticProps(props));
  };
}

export const mdxComponents = {
  Callout: withStaticProps(Callout),
  Timeline: withStaticProps(Timeline),
  Tabs: withStaticProps(Tabs),
  Tab,
  Accordion: withStaticProps(Accordion),
  CodeTabs: withStaticProps(CodeTabs),
  FileTree: withStaticProps(FileTree),
  Terminal: withStaticProps(Terminal),
  GitHubCard: withStaticProps(GitHubCard),
  LinkPreview: withStaticProps(LinkPreview),
  Mermaid: withStaticProps(Mermaid),
  Tweet,
  YouTube,
  VideoPreview,
  HierarchyDemo,
  VisualDnaBuilder,
  VisualStorytellingFramework,
  ImageCaptionGrid,
  ImageCaptionItem,
  ImageTextList,
  ImageTextItem,
  LightingDirectionCarousel,
  img: MdxImage,
  pre: CodeBlock,
  code: MdxInlineCode,
  a: MdxLink,
  blockquote: MdxBlockquote,
  h1: (props: { children?: ReactNode; id?: string; className?: string }) =>
    createElement(MdxHeading, { level: 1, id: props.id, className: props.className }, props.children),
  h2: (props: { children?: ReactNode; id?: string; className?: string }) =>
    createElement(MdxHeading, { level: 2, id: props.id, className: props.className }, props.children),
  h3: (props: { children?: ReactNode; id?: string; className?: string }) =>
    createElement(MdxHeading, { level: 3, id: props.id, className: props.className }, props.children),
  h4: (props: { children?: ReactNode; id?: string; className?: string }) =>
    createElement(MdxHeading, { level: 4, id: props.id, className: props.className }, props.children),
  table: MdxTable,
};
