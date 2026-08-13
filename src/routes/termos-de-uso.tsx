import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/termos-de-uso")({
  component: Page,
});

function Page() {
  return null;
}
