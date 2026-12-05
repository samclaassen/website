import { notFound } from "next/navigation";
import { HubPage } from "@/components/directory/HubPage";
import { GUIDES, GUIDES_PATH, getHub, hubsByKind, periodTypeHubs } from "@/lib/directory";
import { generatePageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return hubsByKind("period").map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const hub = getHub("period", slug);
  if (!hub) return {};
  return generatePageMetadata({ title: hub.title, description: hub.description, path: hub.path });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const hub = getHub("period", slug);
  if (!hub) notFound();
  const children = periodTypeHubs()
    .filter((h) => h.slug.startsWith(`${slug}/`))
    .map((h) => ({ label: h.title, path: h.path }));
  const siblings = hubsByKind("period")
    .filter((h) => h.slug !== slug)
    .map((h) => ({ label: h.title, path: h.path }));
  const guides = GUIDES.filter((guide) => guide.periods?.includes(slug))
    .map((guide) => ({ label: guide.question, path: `${GUIDES_PATH}/${guide.slug}` }));
  return (
    <HubPage
      hub={hub}
      related={[...guides, ...children, ...siblings, { label: "Which front-door hardware suits a Victorian, Craftsman, or Colonial Revival house?", path: "/care/front-door-hardware-by-period" }]}
    />
  );
}
