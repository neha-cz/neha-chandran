import type { ReactNode } from "react";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-[3.6rem] w-[3.6rem] md:h-[4rem] md:w-[4rem]"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

const ray = (angle: number, r1: number, r2: number) => {
  const rad = (angle * Math.PI) / 180;
  return {
    x1: 24 + r1 * Math.cos(rad),
    y1: 24 + r1 * Math.sin(rad),
    x2: 24 + r2 * Math.cos(rad),
    y2: 24 + r2 * Math.sin(rad),
  };
};

export function ShootingStarIcon() {
  return (
    <Icon>
      <polygon
        fill="currentColor"
        points="32,8 34,13.25 39.61,13.53 35.23,17.05 36.7,22.47 32,19.4 27.3,22.47 28.77,17.05 24.39,13.53 30,13.25"
      />
      <line x1="25" y1="22" x2="8" y2="39" />
      <line x1="23" y1="17.5" x2="11" y2="29.5" opacity={0.6} />
      <line x1="30" y1="25.5" x2="19" y2="36.5" opacity={0.6} />
    </Icon>
  );
}

export function SunIcon() {
  return (
    <Icon>
      <circle cx="24" cy="24" r="7" fill="currentColor" />
      {Array.from({ length: 16 }, (_, i) => (
        <line key={i} {...ray(i * 22.5, 10.5, i % 2 === 0 ? 18 : 14.5)} />
      ))}
    </Icon>
  );
}

export function ChocolateBarIcon() {
  return (
    <Icon>
      <rect x="13" y="6" width="22" height="36" rx="2.5" />
      <line x1="24" y1="6" x2="24" y2="29" />
      <line x1="13" y1="13.5" x2="35" y2="13.5" />
      <line x1="13" y1="21" x2="35" y2="21" />
      <path
        d="M13 29.5 l2.75 -2 l2.75 2 l2.75 -2 l2.75 2 l2.75 -2 l2.75 2 l2.75 -2 l2.75 2 V39.5 a2.5 2.5 0 0 1 -2.5 2.5 H15.5 a2.5 2.5 0 0 1 -2.5 -2.5 Z"
        fill="currentColor"
        fillOpacity={0.35}
      />
    </Icon>
  );
}

export function MusicNoteIcon() {
  return (
    <Icon>
      <ellipse cx="16" cy="34" rx="4.6" ry="3.4" transform="rotate(-20 16 34)" fill="currentColor" />
      <ellipse cx="32" cy="30" rx="4.6" ry="3.4" transform="rotate(-20 32 30)" fill="currentColor" />
      <line x1="20.2" y1="32.6" x2="20.2" y2="12" />
      <line x1="36.2" y1="28.6" x2="36.2" y2="8" />
      <path d="M20.2 12 L36.2 8 L36.2 12 L20.2 16 Z" fill="currentColor" />
    </Icon>
  );
}
