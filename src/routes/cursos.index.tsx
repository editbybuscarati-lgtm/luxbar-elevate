import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/cursos/")({
  component: Page,
});

function Page() {
  return null;
}
