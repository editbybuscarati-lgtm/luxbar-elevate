import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/a-luxbar")({
  component: Page,
});

function Page() {
  return null;
}
