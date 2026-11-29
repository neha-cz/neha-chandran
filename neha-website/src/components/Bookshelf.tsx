import { useState } from "react";
import { cn } from "@/lib/utils";

export type ShelfBook = {
  title: string;
  spineTitle?: string;
  author: string;
  year: string;
  form: string;
  pages: number;
  height: number;
  color: string;
  ink: string;
};

type Anim = "" | "show" | "showback" | "showaway" | "putaway";

const COVER_WIDTH = 170;

const thicknessOf = (book: ShelfBook) => Math.round(Math.min(48, 14 + book.pages / 12));
const lastName = (author: string) => author.split(" ").slice(-1)[0];

function nextAnims(prev: Record<string, Anim>, clicked: string | null) {
  const next: Record<string, Anim> = {};
  for (const [id, anim] of Object.entries(prev)) {
    if (id === clicked) continue;
    next[id] = anim === "show" ? "showaway" : anim === "showback" ? "putaway" : anim;
  }
  if (clicked) {
    const current = prev[clicked] ?? "";
    next[clicked] = current === "show" ? "showback" : current === "showback" ? "putaway" : "show";
  }
  return next;
}

export default function Bookshelf({ books }: { books: ShelfBook[] }) {
  const [anims, setAnims] = useState<Record<string, Anim>>({});

  const maxHeight = Math.max(...books.map((b) => b.height));
  const totalWidth = books.reduce((sum, b) => sum + thicknessOf(b), 0);
  let offset = 0;

  return (
    <div
      className="overflow-x-clip pb-6 pt-16"
      onClick={(e) => e.target === e.currentTarget && setAnims((prev) => nextAnims(prev, null))}
    >
      <div className="mx-auto -mb-[104px] w-fit origin-top scale-[0.62] sm:-mb-[27px] sm:scale-90 md:mb-0 md:scale-100">
        <div
          className="shelf relative"
          style={{ width: totalWidth, height: maxHeight, perspective: 800 }}
        >
          {books.map((book) => {
            const t = thicknessOf(book);
            const left = offset + t / 2 - COVER_WIDTH / 2;
            offset += t;
            const anim = anims[book.title] ?? "";
            const idle = anim === "" || anim === "putaway" || anim === "showaway";
            const spineChars = (book.spineTitle ?? book.title).length + lastName(book.author).length;
            const spineFont = Math.min(
              Math.round(t * 0.42),
              13,
              Math.floor((book.height - 44) / (spineChars * 0.52)),
            );

            return (
              <div
                key={book.title}
                className={cn("shelf-slot", idle && "is-idle")}
                style={{
                  left,
                  top: maxHeight - book.height,
                  width: COVER_WIDTH,
                  height: book.height,
                }}
              >
                <button
                  type="button"
                  aria-label={`${book.title} by ${book.author}`}
                  className={cn("shelf-book", anim)}
                  onClick={() => setAnims((prev) => nextAnims(prev, book.title))}
                >
                  <div
                    className="shelf-face flex flex-col items-center justify-between rounded-r-[3px] px-4 py-6 text-center"
                    style={{
                      left: 0,
                      width: COVER_WIDTH,
                      height: book.height,
                      transform: `translateZ(${t / 2}px)`,
                      color: book.ink,
                      background: `linear-gradient(90deg, rgba(0,0,0,0.28) 0px, rgba(255,255,255,0.12) 5px, rgba(0,0,0,0) 12px), ${book.color}`,
                    }}
                  >
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-2.5 rounded-sm border"
                      style={{ borderColor: `${book.ink}40` }}
                    />
                    <span className="text-[0.6rem] uppercase tracking-[0.2em] opacity-70">
                      {book.form}
                    </span>
                    <span className="text-[1.05rem] leading-snug">{book.title}</span>
                    <span className="text-[0.72rem] opacity-80">
                      <span aria-hidden className="mb-1 block opacity-60">
                        ✦
                      </span>
                      {book.author}
                    </span>
                  </div>

                  <div
                    className="shelf-face flex flex-col justify-center gap-2 rounded-l-[3px] px-5 text-left"
                    style={{
                      left: 0,
                      width: COVER_WIDTH,
                      height: book.height,
                      transform: `rotateY(180deg) translateZ(${t / 2}px)`,
                      color: book.ink,
                      background: book.color,
                    }}
                  >
                    <span className="text-[0.85rem] leading-snug">{book.title}</span>
                    <span className="text-[0.7rem] opacity-75">
                      {book.author} · {book.year}
                    </span>
                    <span className="mt-2 text-[0.62rem] uppercase tracking-[0.2em] opacity-60">
                      {book.form}
                    </span>
                  </div>

                  <div
                    className="shelf-face flex items-center justify-center overflow-hidden"
                    style={{
                      left: (COVER_WIDTH - t) / 2,
                      width: t,
                      height: book.height,
                      transform: `rotateY(-90deg) translateZ(${COVER_WIDTH / 2}px)`,
                      color: book.ink,
                      background: `linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.14) 20%, rgba(255,255,255,0.14) 80%, rgba(255,255,255,0) 100%), ${book.color}`,
                    }}
                  >
                    <span
                      className="whitespace-nowrap py-3 [writing-mode:vertical-rl]"
                      style={{ fontSize: spineFont, lineHeight: `${t}px` }}
                    >
                      {book.spineTitle ?? book.title}
                      <span className="ms-2.5 opacity-70" style={{ fontSize: spineFont - 1 }}>
                        {lastName(book.author)}
                      </span>
                    </span>
                  </div>

                  <div
                    aria-hidden
                    className="shelf-face"
                    style={{
                      left: (COVER_WIDTH - t) / 2 + 1,
                      top: 3,
                      width: t - 2,
                      height: book.height - 6,
                      transform: `rotateY(90deg) translateZ(${COVER_WIDTH / 2 - 3}px)`,
                      background:
                        "repeating-linear-gradient(90deg, #f3f0e6 0px, #f3f0e6 2px, #e2ddd0 3px)",
                    }}
                  />
                </button>
              </div>
            );
          })}
        </div>
        <div
          aria-hidden
          className="relative -mx-6 mt-3 h-3 rounded-sm bg-gradient-to-b from-[#8b7a86]/50 to-[#8b7a86]/20 shadow-[0_14px_24px_-8px_rgba(52,40,60,0.45)]"
        />
      </div>
    </div>
  );
}
