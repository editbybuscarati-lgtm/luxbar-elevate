import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/eventos")({
  component: Page,
});

function Page() {
  return null;
}
