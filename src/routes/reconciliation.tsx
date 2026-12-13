import { createFileRoute } from "@tanstack/react-router";
import { RoutePlaceholder } from "@/components/route-placeholder";

export const Route = createFileRoute("/reconciliation")({
  head: () => ({ meta: [{ title: "Reconciliation · ProjectLedger" }, { name: "description", content: "Review and reconcile project bank entries." }, { property: "og:title", content: "Reconciliation · ProjectLedger" }, { property: "og:description", content: "Review and reconcile project bank entries." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => <RoutePlaceholder title="Reconciliation" />,
});