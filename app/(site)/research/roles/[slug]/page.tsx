import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RoleDetail } from "@/modules/research/components/role-detail";
import {
  getObservationsForRole,
  getRoleBySlug,
  getRoles,
} from "@/lib/content/role-reader";
import { buildUrl } from "@/lib/metadata";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const roles = await getRoles();
  return roles.map((role) => ({ slug: role.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const role = await getRoleBySlug(slug);
  if (!role) return { title: "人物未找到" };
  return {
    title: `${role.displayName} · 人物追踪`,
    description: role.headline,
    alternates: { canonical: buildUrl(`/research/roles/${role.slug}`) },
  };
}

export default async function RoleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const role = await getRoleBySlug(slug);
  if (!role) notFound();

  const observations = await getObservationsForRole(role.slug);
  return <RoleDetail role={role} observations={observations} />;
}
