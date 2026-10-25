import type { ReactNode } from "react";

export default function ServicesLayout({ children }: { children: ReactNode }) {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="bg-background min-h-screen pt-18"
    >
      {children}
    </main>
  );
}
