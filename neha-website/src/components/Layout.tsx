import { ReactNode } from "react";

type LayoutProps = {
  children: ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="flex min-h-dvh items-stretch justify-center text-[#d4d6ff] font-antiqua md:items-center">
      <main className="w-full">{children}</main>
    </div>
  );
}

