import { createFileRoute } from "@tanstack/react-router";
import { RoutePlaceholder } from "@/components/route-placeholder";

export const Route = createFileRoute("/activity")({
  head: () => ({ meta: [{ title: "Activity log · ProjectLedger" }, { name: "description", content: "Review changes made in this project workspace." }, { property: "og:title", content: "Activity log · ProjectLedger" }, { property: "og:description", content: "Review changes made in this project workspace." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => <RoutePlaceholder title="Activity log" />,
});