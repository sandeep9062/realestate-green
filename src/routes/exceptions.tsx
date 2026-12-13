import { createFileRoute } from "@tanstack/react-router";
import { RoutePlaceholder } from "@/components/route-placeholder";

export const Route = createFileRoute("/exceptions")({
  head: () => ({ meta: [{ title: "Exceptions · ProjectLedger" }, { name: "description", content: "Track unmatched and high-priority project entries." }, { property: "og:title", content: "Exceptions · ProjectLedger" }, { property: "og:description", content: "Track unmatched and high-priority project entries." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => <RoutePlaceholder title="Exceptions" />,
});