import { notFound } from "next/navigation";
import { HubPage } from "@/components/directory/HubPage";
import { getHub, hubsByKind } from "@/lib/directory";
import { generatePageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return hubsByKind("maker").map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const hub = getHub("maker", slug);
  if (!hub) return {};
  return generatePageMetadata({ title: hub.title, description: hub.description, path: hub.path });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const hub = getHub("maker", slug);
  if (!hub) notFound();
  const siblings = hubsByKind("maker").filter((h) => h.slug !== slug).slice(0, 6).map((h) => ({ label: h.title, path: h.path }));
  return <HubPage hub={hub} related={siblings} />;
}
