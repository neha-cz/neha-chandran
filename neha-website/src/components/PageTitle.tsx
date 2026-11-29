import type { ReactNode } from "react";

export default function PageTitle({ children }: { children: ReactNode }) {
  return (
    <h1 className="mb-5 text-center text-[1.85rem] font-normal leading-tight tracking-wide md:mb-6 md:text-[2.45rem]">
      {children}
    </h1>
  );
}
