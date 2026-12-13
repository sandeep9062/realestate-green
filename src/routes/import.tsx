import { createFileRoute } from "@tanstack/react-router";
import { RoutePlaceholder } from "@/components/route-placeholder";

export const Route = createFileRoute("/import")({
  head: () => ({ meta: [{ title: "Import data · ProjectLedger" }, { name: "description", content: "Import and review project bank and sales records." }, { property: "og:title", content: "Import data · ProjectLedger" }, { property: "og:description", content: "Import and review project bank and sales records." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => <RoutePlaceholder title="Import data" />,
});