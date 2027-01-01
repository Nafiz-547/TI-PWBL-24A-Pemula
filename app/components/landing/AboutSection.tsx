import { AboutStats } from "./AboutStats";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-border/50 px-4 py-20 sm:py-28"
    >
      {/* Efek glow latar lembut */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-8 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid max-w-5xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Kolom Kiri: Teks Pengenalan */}
        <div className="lg:col-span-7">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            Tentang Kami
          </span>

          <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl lg:text-[36px]">
            DevCom — Ruang Tumbuh Developer TI-PWBL-24A
          </h2>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              <strong className="font-semibold text-foreground">
                Developer Community (DevCom)
              </strong>{" "}
              adalah wadah belajar kolaboratif bagi mahasiswa yang tertarik
              mendalami pengembangan web, backend, dan kolaborasi perangkat
              lunak secara praktis.
            </p>
            <p>
              Di sini anggota saling belajar antar-rekan, membangun proyek
              nyata dari awal hingga rilis, dan mempersiapkan diri menghadapi
              kebutuhan industri bersama{" "}
              <span className="font-semibold text-primary">DevCom</span>.
            </p>
          </div>
        </div>

        {/* Kolom Kanan: Kartu Statistik 2x2 */}
        <div className="lg:col-span-5">
          <AboutStats />
        </div>
      </div>
    </section>
  );
}
