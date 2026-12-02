import { notFound } from "next/navigation";
import { HubPage } from "@/components/directory/HubPage";
import { getHub, periodTypeHubs } from "@/lib/directory";
import { generatePageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return periodTypeHubs().map((h) => {
    const [slug, type] = h.slug.split("/");
    return { slug, type };
  });
}

type Params = Promise<{ slug: string; type: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { slug, type } = await params;
  const hub = getHub("periodType", `${slug}/${type}`);
  if (!hub) return {};
  return generatePageMetadata({ title: hub.title, description: hub.description, path: hub.path });
}

export default async function Page({ params }: { params: Params }) {
  const { slug, type } = await params;
  const hub = getHub("periodType", `${slug}/${type}`);
  if (!hub) notFound();
  const related = [
    ...(hub.parent ? [{ label: `All ${hub.parent.label} hardware`, path: hub.parent.path }] : []),
    { label: `All ${type.replace(/-/g, " ")}`, path: `/types/${type}` },
  ];
  return <HubPage hub={hub} related={related} />;
}
