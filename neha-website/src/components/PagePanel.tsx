import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { cn } from "@/lib/utils";
import Bats from "./Bats";

export default function PagePanel({
  children,
  hideScrollbar = false,
  header,
  scrollRef: externalScrollRef,
}: {
  children?: ReactNode;
  hideScrollbar?: boolean;
  header?: ReactNode;
  scrollRef?: RefObject<HTMLDivElement>;
}) {
  const ownScrollRef = useRef<HTMLDivElement>(null);
  const scrollRef = externalScrollRef ?? ownScrollRef;
  const dragRef = useRef<{ startY: number; startTop: number } | null>(null);
  const [overflows, setOverflows] = useState(false);
  const [thumb, setThumb] = useState({ top: 0, height: 32 });

  const updateThumb = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const { scrollTop, scrollHeight, clientHeight } = el;
    const canScroll = scrollHeight > clientHeight + 2;
    setOverflows(canScroll);
    if (!canScroll) return;
    const height = Math.max(28, (clientHeight / scrollHeight) * clientHeight);
    const maxTop = Math.max(0, clientHeight - height);
    const range = scrollHeight - clientHeight;
    const top = range <= 0 ? 0 : (scrollTop / range) * maxTop;
    setThumb({ top, height });
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateThumb();
    const frame = requestAnimationFrame(updateThumb);
    const observer = new ResizeObserver(updateThumb);
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);
    el.addEventListener("scroll", updateThumb);
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", updateThumb);
      cancelAnimationFrame(frame);
    };
  }, [children, updateThumb]);

  const onThumbPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { startY: event.clientY, startTop: thumb.top };
  };

  const onThumbPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const el = scrollRef.current;
    if (!el) return;
    const { scrollHeight, clientHeight } = el;
    const maxTop = Math.max(0, clientHeight - thumb.height);
    const nextTop = Math.min(
      maxTop,
      Math.max(0, dragRef.current.startTop + (event.clientY - dragRef.current.startY))
    );
    const range = scrollHeight - clientHeight;
    el.scrollTop = maxTop === 0 || range <= 0 ? 0 : (nextTop / maxTop) * range;
  };

  const onThumbPointerUp = () => {
    dragRef.current = null;
  };

  const barVisible = overflows && !hideScrollbar;

  return (
    <div className="mx-auto flex h-dvh w-full max-w-none flex-col md:max-w-[60rem] md:px-6 md:pt-[max(1.5rem,calc(50dvh-20rem))]">
      <div
        className={cn(
          "relative flex min-h-0 flex-1 flex-col overflow-hidden text-[#34304d]",
          "rounded-none border-0 shadow-none",
          "md:rounded-t-[1.65rem] md:border-x md:border-t md:border-white/40",
          "bg-[linear-gradient(135deg,#f3efd8,#ebe7cc_55%,#e3dfc6)]",
          "md:bg-[linear-gradient(135deg,rgba(246,242,220,0.8),rgba(236,232,204,0.74)_55%,rgba(226,222,196,0.74))]",
          "md:shadow-[0_-8px_32px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.55)]",
          "md:backdrop-blur-[40px]",
          "px-5 pt-[calc(env(safe-area-inset-top)+3.5rem)] pb-[calc(env(safe-area-inset-bottom)+1rem)] md:px-12 md:pt-10 md:pb-6 lg:px-16"
        )}
      >
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-1/2 w-[70%] -translate-x-1/2 rounded-full bg-gradient-to-r from-transparent via-[#fdfbe8]/35 to-transparent blur-3xl"
          aria-hidden
        />
        <Bats className="absolute left-5 top-4 z-[2] w-14 opacity-85 md:left-8 md:top-6 md:w-16" />
        <div className="relative z-[1] flex min-h-0 w-full flex-1 flex-col">
          {header}
          <div className="relative mt-3 min-h-0 flex-1">
            <div
              ref={scrollRef}
              className="panel-scroll absolute inset-0 overflow-y-scroll overscroll-contain [mask-image:linear-gradient(to_bottom,transparent,#000_1.25rem)]"
            >
              <div className={cn("flex min-h-full flex-col", barVisible && "md:pr-4")}>
                {children}
              </div>
            </div>
            {barVisible && (
              <div
                className="absolute right-0 top-0 z-10 hidden h-full w-1.5 rounded-full bg-[#34304d]/10 md:block"
                aria-hidden
              >
                <div
                  role="presentation"
                  className="absolute left-0 right-0 cursor-grab rounded-full bg-[#34304d]/30 hover:bg-[#34304d]/45 active:cursor-grabbing"
                  style={{ top: thumb.top, height: thumb.height }}
                  onPointerDown={onThumbPointerDown}
                  onPointerMove={onThumbPointerMove}
                  onPointerUp={onThumbPointerUp}
                  onPointerCancel={onThumbPointerUp}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
