import { cn } from "@/lib/utils";

const batPath =
  "M16 6L16.9 4.2L17.4 6.3C19.5 4 23 1.5 31 0.5C29.2 2.8 28.6 5.4 29 8.4C27.4 7 25.2 7.2 24.2 9.4C22.8 7.8 20.6 8.2 19.8 10.4C18.9 9.6 17.9 9.9 17.3 11.4L16 14L14.7 11.4C14.1 9.9 13.1 9.6 12.2 10.4C11.4 8.2 9.2 7.8 7.8 9.4C6.8 7.2 4.6 7 3 8.4C3.4 5.4 2.8 2.8 1 0.5C9 1.5 12.5 4 14.6 6.3L15.1 4.2Z";

export default function Bats({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 36"
      fill="currentColor"
      aria-hidden
      className={cn("pointer-events-none text-[#3e4276]", className)}
    >
      <path d={batPath} transform="translate(2 18) rotate(-8 16 8)" />
      <path d={batPath} transform="translate(38 2) scale(0.7) rotate(10 16 8)" />
    </svg>
  );
}
