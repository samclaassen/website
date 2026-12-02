import { HubIndex } from "@/components/directory/HubPage";
import { HUB_INDEX, hubsByKind } from "@/lib/directory";
import { generatePageMetadata } from "@/lib/seo";

const INTRO = "Every piece we've checked, grouped by where it goes in the house. A room gets its own page once at least three pieces qualify.";

export const metadata = generatePageMetadata({ title: HUB_INDEX.room.title, description: INTRO, path: HUB_INDEX.room.path });

export default function Page() {
  return <HubIndex kind="room" hubs={hubsByKind("room")} intro={INTRO} />;
}
