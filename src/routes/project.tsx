import { createFileRoute } from "@tanstack/react-router";
import { RoutePlaceholder } from "@/components/route-placeholder";

export const Route = createFileRoute("/project")({
  head: () => ({ meta: [{ title: "Project overview · ProjectLedger" }, { name: "description", content: "Project funds and reporting overview." }, { property: "og:title", content: "Project overview · ProjectLedger" }, { property: "og:description", content: "Project funds and reporting overview." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => <RoutePlaceholder title="Project overview" />,
});