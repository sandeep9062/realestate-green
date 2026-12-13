import { createFileRoute } from "@tanstack/react-router";
import { RoutePlaceholder } from "@/components/route-placeholder";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in · ProjectLedger" }, { name: "description", content: "Enter the ProjectLedger demo workspace." }, { property: "og:title", content: "Sign in · ProjectLedger" }, { property: "og:description", content: "Enter the ProjectLedger demo workspace." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => <RoutePlaceholder title="Demo sign in" />,
});