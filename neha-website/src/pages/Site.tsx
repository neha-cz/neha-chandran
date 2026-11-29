import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import Nav, { sections, type SectionId } from "@/components/Nav";
import PagePanel from "@/components/PagePanel";
import { cn } from "@/lib/utils";
import Home from "./Home";
import Quests from "./Quests";
import Recs from "./Recs";
import Thoughts from "./Thoughts";
import Work from "./Work";
import Writing from "./Writing";

const content: Record<SectionId, ComponentType> = {
  home: Home,
  work: Work,
  quests: Quests,
  recs: Recs,
  writing: Writing,
  thoughts: Thoughts,
};

const pathFor = (id: SectionId) => sections.find((section) => section.id === id)!.path;

export default function Site({ initial = "home" }: { initial?: SectionId }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<SectionId>(initial);
  const lockUntil = useRef(0);

  const markActive = useCallback((id: SectionId) => {
    setActive(id);
    const path = pathFor(id);
    if (window.location.pathname !== path) window.history.replaceState(null, "", path);
  }, []);

  const select = (id: SectionId) => {
    lockUntil.current = performance.now() + 1500;
    markActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    if (initial === "home") return;
    const jump = () => document.getElementById(initial)?.scrollIntoView({ block: "start" });
    jump();
    document.fonts?.ready.then(jump);
  }, [initial]);

  useEffect(() => {
    const root = scrollRef.current;
    if (!root) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      if (performance.now() < lockUntil.current) return;
      const atBottom = root.scrollTop + root.clientHeight >= root.scrollHeight - 4;
      const line = root.getBoundingClientRect().top + root.clientHeight * 0.3;
      let current: SectionId = sections[0].id;
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= line) current = section.id;
      }
      markActive(atBottom ? sections[sections.length - 1].id : current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onScrollEnd = () => {
      lockUntil.current = 0;
      update();
    };

    root.addEventListener("scroll", onScroll, { passive: true });
    root.addEventListener("scrollend", onScrollEnd);
    return () => {
      root.removeEventListener("scroll", onScroll);
      root.removeEventListener("scrollend", onScrollEnd);
      cancelAnimationFrame(frame);
    };
  }, [markActive]);

  return (
    <PagePanel scrollRef={scrollRef} header={<Nav active={active} onSelect={select} />}>
      {sections.map(({ id }, index) => {
        const Section = content[id];
        return (
          <section
            key={id}
            id={id}
            data-section
            className={cn("scroll-mt-6", index === 0 ? "pt-6" : "mt-16 md:mt-20")}
          >
            <Section />
          </section>
        );
      })}
    </PagePanel>
  );
}
