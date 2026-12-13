import { createFileRoute } from "@tanstack/react-router";
import { RoutePlaceholder } from "@/components/route-placeholder";

export const Route = createFileRoute("/documents")({
  head: () => ({ meta: [{ title: "Documents · ProjectLedger" }, { name: "description", content: "Track quarterly compliance documents." }, { property: "og:title", content: "Documents · ProjectLedger" }, { property: "og:description", content: "Track quarterly compliance documents." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => <RoutePlaceholder title="Documents" />,
});