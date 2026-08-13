import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/cursos/$slug")({
  component: Page,
});

function Page() {
  return null;
}
