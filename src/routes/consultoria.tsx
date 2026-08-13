import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/consultoria")({
  component: Page,
});

function Page() {
  return null;
}
