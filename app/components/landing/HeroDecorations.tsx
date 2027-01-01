function FourPointStar({
  className,
  color,
}: {
  className: string;
  color: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <path
        d="M50 4 C56 38, 62 44, 96 50 C62 56, 56 62, 50 96 C44 62, 38 56, 4 50 C38 44, 44 38, 50 4 Z"
        fill={color}
      />
    </svg>
  );
}

export function HeroDecorations() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Ambient soft gradient glows */}
      <div className="absolute -left-24 -top-16 h-80 w-80 rounded-full bg-emerald-500/15 blur-3xl" />
      <div className="absolute -right-24 top-10 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl" />
      <div className="absolute -bottom-24 left-1/4 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl" />
      <div className="absolute bottom-8 right-1/4 h-72 w-72 rounded-full bg-rose-500/10 blur-3xl" />

      {/* 4-point floating stars */}
      <FourPointStar
        color="#facc15"
        className="absolute left-[6%] top-[16%] h-14 w-14 rotate-12 opacity-85 drop-shadow-lg sm:h-16 sm:w-16"
      />
      <FourPointStar
        color="#3b82f6"
        className="absolute left-[22%] top-[4%] h-8 w-8 -rotate-12 opacity-80"
      />
      <FourPointStar
        color="#ef4444"
        className="absolute right-[4%] top-[12%] h-20 w-20 -rotate-12 opacity-85 drop-shadow-xl sm:h-24 sm:w-24"
      />
      <FourPointStar
        color="#f87171"
        className="absolute bottom-[20%] left-[11%] h-9 w-9 rotate-6 opacity-80"
      />
      <FourPointStar
        color="#10b981"
        className="absolute bottom-[18%] right-[7%] h-14 w-14 rotate-12 opacity-90 drop-shadow-lg sm:h-16 sm:w-16"
      />

      {/* Subtle accent dots */}
      <span className="absolute left-[12%] top-[56%] h-2 w-2 rounded-full bg-emerald-400/60" />
      <span className="absolute right-[18%] top-[54%] h-2 w-2 rounded-full bg-emerald-400/60" />
      <span className="absolute bottom-[24%] left-[28%] h-2 w-2 rounded-full bg-amber-300/60" />
      <span className="absolute right-[29%] top-[24%] h-1.5 w-1.5 rounded-full bg-sky-400/60" />
    </div>
  );
}
