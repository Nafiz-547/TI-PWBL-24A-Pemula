import { learningPaths } from "./learning-paths-data";
import { LearningPathCard } from "./LearningPathCard";

export function LearningPathsSection() {
  return (
    <section
      id="learning-paths"
      className="relative scroll-mt-24 overflow-hidden border-t border-border/50 px-4 py-20 sm:py-28"
    >
      {/* Efek cahaya lembut di latar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-rose-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Header Bagian */}
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Learning Paths
            </span>
            <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl lg:text-[36px]">
              Enam jalur belajar bersama kami
            </h2>
          </div>

          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base lg:col-span-6">
            Pilih jalur sesuai minatmu. Setiap jalur dilengkapi materi
            terstruktur, sesi praktik, dan pendampingan hingga menghasilkan
            proyek nyata bersama tim.
          </p>
        </div>

        {/* Grid 6 Kartu */}
        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {learningPaths.map((path) => (
            <LearningPathCard key={path.code} path={path} />
          ))}
        </div>
      </div>
    </section>
  );
}
