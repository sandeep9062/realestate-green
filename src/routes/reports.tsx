import { createFileRoute } from "@tanstack/react-router";
import { RoutePlaceholder } from "@/components/route-placeholder";

export const Route = createFileRoute("/reports")({
  head: () => ({ meta: [{ title: "Quarterly report · ProjectLedger" }, { name: "description", content: "Prepare and review the quarterly RERA report." }, { property: "og:title", content: "Quarterly report · ProjectLedger" }, { property: "og:description", content: "Prepare and review the quarterly RERA report." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => <RoutePlaceholder title="Quarterly report" />,
});