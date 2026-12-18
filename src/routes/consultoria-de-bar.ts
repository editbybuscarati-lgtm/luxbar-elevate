import { createFileRoute } from "@tanstack/react-router";
import page from "../pages/consultoria-de-bar.html?raw";

export const Route = createFileRoute("/consultoria-de-bar")({
  server: {
    handlers: {
      GET: () => new Response(page, {
        headers: { "Content-Type": "text/html; charset=utf-8" },
      }),
    },
  },
});
