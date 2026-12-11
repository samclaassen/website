import { HubIndex } from "@/components/directory/HubPage";
import { HUB_INDEX, hubsByKind } from "@/lib/directory";
import { generatePageMetadata } from "@/lib/seo";
import { metaDescription } from "@/lib/seo";

const INTRO = "Hardware still made today for older houses, grouped by architectural period. Each piece says which original or style it follows, with the source. A period gets its own page once at least three pieces qualify.";

export const metadata = generatePageMetadata({ title: HUB_INDEX.period.title, description: metaDescription(INTRO), path: HUB_INDEX.period.path });

export default function Page() {
  return <HubIndex kind="period" hubs={hubsByKind("period")} intro={INTRO} />;
}
