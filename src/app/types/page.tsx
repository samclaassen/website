import { HubIndex } from "@/components/directory/HubPage";
import { HUB_INDEX, hubsByKind } from "@/lib/directory";
import { generatePageMetadata } from "@/lib/seo";

const INTRO = "Every piece we've checked, grouped by what it is. A type gets its own page once at least three pieces qualify.";

export const metadata = generatePageMetadata({ title: HUB_INDEX.type.title, description: INTRO, path: HUB_INDEX.type.path });

export default function Page() {
  return <HubIndex kind="type" hubs={hubsByKind("type")} intro={INTRO} />;
}
