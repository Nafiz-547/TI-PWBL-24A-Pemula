import Image from "next/image";
import Link from "next/link";
import { HeroDecorations } from "./HeroDecorations";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[calc(100vh-5.5rem)] flex-col items-center justify-center overflow-hidden px-4 py-16 text-center">
      <HeroDecorations />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
        {/* Badge pill di atas judul */}
        <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-border bg-card/90 px-4 py-1.5 text-xs font-medium text-foreground shadow-md backdrop-blur-sm sm:text-sm">
          <Image
            src="/logo-devcom.svg"
            alt="DevCom badge"
            width={20}
            height={20}
            className="rounded-full ring-1 ring-foreground/20"
          />
          <span className="font-semibold text-primary">DevCom</span>
          <span className="text-muted-foreground">TI-PWBL-24A</span>
        </div>

        {/* Judul utama responsif untuk Special Gothic Expanded One */}
        <h1 className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-[44px]">
          Connect, Learn, and Grow as a Developer
        </h1>

        {/* Subjudul deskripsi komunitas */}
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Komunitas developer kolaboratif di kelas TI-PWBL-24A. Kita membangun
          produk nyata, belajar bersama mentor dan rekan tim, serta berkembang
          bersama teknologi web modern.
        </p>

        {/* Dua tombol CTA pill */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="#learning-paths"
            className="rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-md transition-opacity hover:opacity-90"
          >
            Explore Learning Paths
          </Link>
          <Link
            href="#events"
            className="rounded-full border border-primary/50 bg-card/70 px-7 py-3 text-sm font-semibold text-primary transition-colors hover:bg-accent"
          >
            See Our Events
          </Link>
        </div>

        {/* Indikator ekosistem di bagian bawah hero */}
        <div className="mt-14 flex items-center gap-3 border-t border-border/70 pt-5 text-xs text-muted-foreground sm:text-sm">
          <span className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-sky-400" />
            <span className="h-2 w-2 rounded-full bg-rose-400" />
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span className="h-2 w-2 rounded-full bg-primary" />
          </span>
          <span>Bagian dari ekosistem belajar DevCom PWBL 2026</span>
        </div>
      </div>
    </section>
  );
}
