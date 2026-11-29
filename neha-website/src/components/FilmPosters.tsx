import type { PointerEvent, ReactNode } from "react";

export type Film = {
  title: string;
  director: string;
  year: string;
  motif: ReactNode;
  from: string;
  to: string;
  ink: string;
};

const resetTilt = (el: HTMLElement) => {
  el.style.transform = "";
  el.style.setProperty("--glare-x", "50%");
  el.style.setProperty("--glare-y", "0%");
};

function tilt(event: PointerEvent<HTMLElement>) {
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;
  el.style.transform = `perspective(700px) rotateX(${(0.5 - y) * 14}deg) rotateY(${(x - 0.5) * 14}deg) translateY(-4px)`;
  el.style.setProperty("--glare-x", `${x * 100}%`);
  el.style.setProperty("--glare-y", `${y * 100}%`);
}

function Poster({ film }: { film: Film }) {
  return (
    <figure
      className="group relative aspect-[2/3] w-[118px] overflow-hidden rounded-md shadow-[0_14px_28px_-12px_rgba(10,8,30,0.8)] ring-1 ring-white/10 transition-transform duration-200 ease-out [--glare-x:50%] [--glare-y:0%] sm:w-[128px] md:w-[136px]"
      style={{ background: `linear-gradient(160deg, ${film.from}, ${film.to})`, color: film.ink }}
      onPointerMove={tilt}
      onPointerLeave={(e) => resetTilt(e.currentTarget)}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-2 rounded-sm border"
        style={{ borderColor: `${film.ink}33` }}
      />
      <div className="relative flex h-full flex-col items-center justify-between px-3 py-4 text-center">
        <span className="text-[0.56rem] uppercase tracking-[0.28em] opacity-70">{film.year}</span>
        <span aria-hidden className="text-[2.6rem] leading-none opacity-85 md:text-[2.9rem]">
          {film.motif}
        </span>
        <figcaption>
          <span className="block text-[0.8rem] leading-tight md:text-[0.86rem]">{film.title}</span>
          <span className="mt-1.5 block text-[0.56rem] uppercase tracking-[0.16em] opacity-65">
            {film.director}
          </span>
        </figcaption>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 shadow-[inset_0_0_36px_6px_rgba(10,8,30,0.45)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle at var(--glare-x) var(--glare-y), rgba(255,255,255,0.28), transparent 55%)",
        }}
      />
    </figure>
  );
}

export default function FilmPosters({ films }: { films: Film[] }) {
  return (
    <div className="mt-4 flex flex-wrap justify-center gap-4 md:gap-5">
      {films.map((film) => (
        <Poster key={film.title} film={film} />
      ))}
    </div>
  );
}
