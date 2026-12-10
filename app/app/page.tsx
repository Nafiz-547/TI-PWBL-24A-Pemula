import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-6 text-center dark:bg-zinc-950">
      <div className="max-w-xl space-y-4">
        <span className="inline-block rounded-full bg-zinc-200 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
          TI-PWBL-24A-Pemula
        </span>

        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Selamat Datang di DEVCOMs
        </h1>

        <p className="text-base text-zinc-600 dark:text-zinc-400">
          Tampilan awal frontend sedang dalam tahap pengembangan.
        </p>
      </div>
    </main>
  );
}

