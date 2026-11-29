import { cn } from "@/lib/utils";

export const sections = [
  { id: "home", path: "/", label: "home" },
  { id: "work", path: "/work", label: "work" },
  { id: "quests", path: "/quests", label: "quests" },
  { id: "recs", path: "/recs", label: "recs" },
  { id: "writing", path: "/writing", label: "writing" },
  { id: "thoughts", path: "/thoughts", label: "thoughts" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

export default function Nav({
  active,
  onSelect,
}: {
  active: SectionId;
  onSelect: (id: SectionId) => void;
}) {
  return (
    <nav
      className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[0.88rem] tracking-wide md:gap-3 md:text-[1.05rem]"
      aria-label="Primary"
    >
      {sections.map((section, index) => (
        <span key={section.id} className="flex items-center gap-2 md:gap-3">
          {index > 0 && (
            <span className="hidden select-none text-[#34304d]/40 md:inline" aria-hidden>
              |
            </span>
          )}
          <a
            href={section.path}
            aria-current={active === section.id ? "true" : undefined}
            onClick={(event) => {
              event.preventDefault();
              onSelect(section.id);
            }}
            className={cn(
              "cursor-pointer transition-colors duration-200",
              active === section.id
                ? "text-[#3e4276]"
                : "text-[#34304d]/60 hover:text-[#3e4276]"
            )}
          >
            {section.label}
          </a>
        </span>
      ))}
    </nav>
  );
}
