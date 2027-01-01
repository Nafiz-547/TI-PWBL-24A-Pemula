const values = [
  {
    number: 1,
    title: "Connect",
    description:
      "Bertemu rekan baru, memperluas jaringan, dan berkolaborasi dengan sesama mahasiswa yang memiliki minat yang sama di bidang teknologi.",
    barColor: "bg-rose-500",
    badgeColor: "bg-rose-500 text-white",
    titleColor: "text-rose-400",
    tilt: "md:-rotate-1 md:hover:rotate-0",
  },
  {
    number: 2,
    title: "Learn",
    description:
      "Mendalami berbagai topik teknis melalui sesi belajar, workshop, dan proyek kolaboratif secara daring maupun tatap muka.",
    barColor: "bg-primary",
    badgeColor: "bg-primary text-primary-foreground",
    titleColor: "text-primary",
    tilt: "md:translate-y-1 md:hover:translate-y-0",
  },
  {
    number: 3,
    title: "Grow",
    description:
      "Menerapkan ilmu yang dipelajari untuk membangun solusi nyata, mengasah kemampuan, dan tumbuh bersama seluruh anggota tim.",
    barColor: "bg-sky-500",
    badgeColor: "bg-sky-500 text-white",
    titleColor: "text-sky-400",
    tilt: "md:rotate-1 md:hover:rotate-0",
  },
];

export function ValuesSection() {
  return (
    <section
      id="values"
      className="relative scroll-mt-24 overflow-hidden border-t border-border/50 px-4 py-20 sm:py-28"
    >
      {/* Glow latar lembut */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-72 w-72 rounded-full bg-rose-500/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Header Bagian */}
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-amber-400">
            Our Values
          </span>

          <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl lg:text-[36px]">
            Nilai Utama <span className="text-primary">DevCom</span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Tiga prinsip yang membentuk setiap kegiatan komunitas kami, mulai
            dari diskusi santai hingga pengerjaan proyek satu semester.
          </p>
        </div>

        {/* Grid 3 Kartu */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {values.map((item) => (
            <div
              key={item.number}
              className={`overflow-hidden rounded-3xl border border-border/80 bg-card/90 shadow-lg backdrop-blur-sm transition-all duration-300 ${item.tilt}`}
            >
              {/* Garis aksen atas kartu */}
              <div className={`h-1.5 w-full ${item.barColor}`} />

              <div className="p-7">
                <div
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold shadow-sm ${item.badgeColor}`}
                >
                  {item.number}
                </div>

                <h3 className={`mt-5 text-xl font-bold ${item.titleColor}`}>
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
