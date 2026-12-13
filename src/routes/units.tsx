import { createFileRoute } from "@tanstack/react-router";
import { RoutePlaceholder } from "@/components/route-placeholder";

export const Route = createFileRoute("/units")({
  head: () => ({ meta: [{ title: "Units · ProjectLedger" }, { name: "description", content: "Review unit demand and collection balances." }, { property: "og:title", content: "Units · ProjectLedger" }, { property: "og:description", content: "Review unit demand and collection balances." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => <RoutePlaceholder title="Units" />,
});