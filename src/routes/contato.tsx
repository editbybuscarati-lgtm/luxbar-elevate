import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contato")({
  component: Page,
});

function Page() {
  return null;
}
