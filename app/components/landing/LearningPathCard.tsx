import type { LearningPath } from "./learning-paths-data";

export function LearningPathCard({ path }: { path: LearningPath }) {
  return (
    <article
      className={`relative mt-4 flex flex-col justify-between rounded-3xl border border-border/80 border-b-[3px] border-r-[3px] bg-card/90 p-6 pt-8 shadow-lg backdrop-blur-sm transition-transform duration-300 ${path.borderAccent} ${path.tilt}`}
    >
      {/* Label pill judul di sisi atas kartu */}
      <div
        className={`absolute -top-4 left-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold shadow-md ${path.pillColor}`}
      >
        <span>{path.code}</span>
        <span aria-hidden="true">·</span>
        <span>{path.title}</span>
      </div>

      <p className="text-sm leading-relaxed text-muted-foreground">
        {path.description}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {path.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-medium text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
