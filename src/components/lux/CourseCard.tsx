import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import type { Course } from "@/data/courses";
import { LuxImage } from "./Media";

export function CourseCard({ course }: { course: Course }) {
  return (
    <article className="group flex h-full flex-col border border-border bg-card transition-colors hover:border-ink/40">
      <LuxImage
        src={course.image.src}
        alt={course.image.alt}
        ratio="3 / 4"
        className="rounded-none object-contain bg-muted"
      />

      <div className="flex flex-1 flex-col p-6">
        <span className="eyebrow">{course.modality}</span>
        <h3 className="mt-3 text-xl leading-tight">{course.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {course.shortDescription}
        </p>
        <p className="mt-4 border-l-2 border-accent pl-3 text-sm font-medium">
          {course.mainBenefit}
        </p>
        <dl className="mt-5 space-y-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Clock className="size-3.5" aria-hidden />
            <dt className="sr-only">Duração</dt>
            <dd>{course.duration}</dd>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="size-3.5" aria-hidden />
            <dt className="sr-only">Local</dt>
            <dd>{course.location}</dd>
          </div>
        </dl>
        <Link
          to="/cursos/$slug"
          params={{ slug: course.slug }}
          className="mt-6 inline-flex items-center gap-2 font-display text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ink transition-colors group-hover:text-accent"
        >
          Ver curso
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      </div>
    </article>
  );
}

export function CourseGrid({ items }: { items: Course[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((c) => (
        <CourseCard key={c.slug} course={c} />
      ))}
    </div>
  );
}