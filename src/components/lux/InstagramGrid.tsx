import { Instagram } from "lucide-react";
import { site } from "@/data/site";
import { photos } from "@/data/photos";
import { LuxButton } from "./Button";
import { LuxImage } from "./Media";

const feed = [
  photos.turmaAgosto,
  photos.balcao1,
  photos.turmaJulho1,
  photos.instructor,
  photos.turmaJunho,
  photos.balcao2,
];

export function InstagramGrid() {
  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {feed.map((p) => (
          <a
            key={p.src}
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
          >
            <LuxImage
              src={p.src}
              alt={p.alt}
              ratio="1 / 1"
              className="rounded-none transition-opacity group-hover:opacity-85"
            />
          </a>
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
