import { createFileRoute } from "@tanstack/react-router";
import { RoutePlaceholder } from "@/components/route-placeholder";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings · ProjectLedger" }, { name: "description", content: "Manage project details and deposit requirements." }, { property: "og:title", content: "Settings · ProjectLedger" }, { property: "og:description", content: "Manage project details and deposit requirements." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => <RoutePlaceholder title="Settings" />,
});