const stats = [
  {
    value: "40+",
    label: "Anggota aktif belajar",
    tilt: "-rotate-1 hover:rotate-0",
  },
  {
    value: "6",
    label: "Jalur belajar terstruktur",
    tilt: "rotate-1 hover:rotate-0",
  },
  {
    value: "10+",
    label: "Proyek nyata bersama tim",
    tilt: "rotate-1 hover:rotate-0",
  },
  {
    value: "2026",
    label: "Berdiri di kelas PWBL 24A",
    tilt: "-rotate-1 hover:rotate-0",
  },
];

export function AboutStats() {
  return (
    <div className="relative">
      {/* Glow lembut di belakang kartu */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-primary/10 blur-2xl"
      />

      <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2">
        {stats.map((item) => (
          <div
            key={item.label}
            className={`rounded-3xl border border-border/80 bg-card/90 p-6 shadow-lg backdrop-blur-sm transition-transform duration-300 ${item.tilt}`}
          >
            <p className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {item.value}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
