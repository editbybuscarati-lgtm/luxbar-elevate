import { Instagram } from "lucide-react";
import { site } from "@/data/site";
import { LuxButton } from "./Button";
import { MediaPlaceholder } from "./Media";

const slots = [
  "Aula prática",
  "Turma formada",
  "Drink autoral",
  "Bastidores",
  "Evento LuxBar",
  "Técnica de bar",
];

export function InstagramGrid() {
  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {slots.map((s) => (
          <MediaPlaceholder key={s} ratio="1 / 1" label={s} className="rounded-none" />
        ))}
      </div>
      <div className="mt-8">
        <LuxButton asChild variant="outline">
          <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
            <Instagram className="size-4" aria-hidden />
            Seguir no Instagram
          </a>
        </LuxButton>
      </div>
    </div>
  );
}