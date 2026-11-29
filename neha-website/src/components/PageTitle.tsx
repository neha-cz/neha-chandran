import type { ReactNode } from "react";

export default function PageTitle({
  children,
  as: Tag = "h1",
}: {
  children: ReactNode;
  as?: "h1" | "h2";
}) {
  return (
    <Tag className="mb-5 text-left text-[1.85rem] font-normal leading-tight tracking-wide md:mb-6 md:text-[2.45rem]">
      {children}
    </Tag>
  );
}
