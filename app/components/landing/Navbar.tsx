"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Values", href: "#values" },
  { label: "Learning Paths", href: "#learning-paths" },
  { label: "Events", href: "#events" },
  { label: "Programs", href: "#programs" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-4 z-50 mx-auto w-full max-w-5xl px-4">
      <nav
        aria-label="Navigasi utama"
        className="flex items-center justify-between rounded-full border border-border/80 bg-card/85 px-4 py-2 shadow-lg backdrop-blur-md"
      >
        {/* Kiri: Logo DevCom dengan ring tipis sesuai palet Ebony */}
        <Link href="/" className="flex items-center gap-3">
          <div className="inline-flex items-center justify-center rounded-full p-0.5 ring-1 ring-foreground/25">
            <Image
              src="/logo-devcom.svg"
              alt="Logo DevCom PWBL"
              width={34}
              height={34}
              className="rounded-full"
              priority
            />
          </div>
          <span className="h-5 w-px bg-border" aria-hidden="true" />
          <div className="flex flex-col leading-none">
            <span className="text-sm font-bold tracking-tight text-foreground">
              DevCom
            </span>
            <span className="text-[11px] text-muted-foreground">
              TI-PWBL-24A
            </span>
          </div>
        </Link>

        {/* Tengah: Menu Desktop */}
        <ul className="hidden items-center gap-6 md:flex">
          {navLinks.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Kanan: Tombol Sign In + Hamburger Mobile */}
        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
          >
            Sign In
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-accent md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Dropdown Menu Mobile */}
      {mobileOpen && (
        <div className="mt-2 rounded-2xl border border-border bg-card/95 p-4 shadow-xl backdrop-blur-md md:hidden">
          <ul className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
