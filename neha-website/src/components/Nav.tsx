import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "home" },
  { to: "/work", label: "work" },
  { to: "/recs", label: "recs" },
  { to: "/thoughts", label: "thoughts" },
  { to: "/writing", label: "writing" },
] as const;

export default function Nav({ centered = false }: { centered?: boolean }) {
  return (
    <nav
      className={cn(
        "flex items-center gap-2.5 text-[0.98rem] tracking-wide md:gap-3 md:text-[1.05rem]",
        centered ? "justify-center" : "justify-start"
      )}
      aria-label="Primary"
    >
      {links.map((link, index) => (
        <span key={link.to} className="flex items-center gap-2.5 md:gap-3">
          {index > 0 && (
            <span className="select-none text-[#34304d]/40" aria-hidden>
              |
            </span>
          )}
          <NavLink
            to={link.to}
            end={link.to === "/"}
            className={({ isActive }) =>
              cn(
                "cursor-pointer transition-colors duration-200",
                isActive
                  ? "text-[#3e4276]"
                  : "text-[#34304d]/60 hover:text-[#3e4276]"
              )
            }
          >
            {link.label}
          </NavLink>
        </span>
      ))}
    </nav>
  );
}
