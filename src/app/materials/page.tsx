import { HubIndex } from "@/components/directory/HubPage";
import { HUB_INDEX, hubsByKind } from "@/lib/directory";
import { generatePageMetadata } from "@/lib/seo";

const INTRO = "Every piece we've checked, grouped by what it's made of. A material gets its own page once at least three pieces qualify.";

export const metadata = generatePageMetadata({ title: HUB_INDEX.material.title, description: INTRO, path: HUB_INDEX.material.path });

export default function Page() {
  return <HubIndex kind="material" hubs={hubsByKind("material")} intro={INTRO} />;
}
