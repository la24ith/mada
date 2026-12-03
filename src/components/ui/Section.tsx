import type { ReactNode } from "react";

export function Section({
  title, subtitle, children, tone = "primary", id,
}: { title?: string; subtitle?: string; children: ReactNode; tone?: "primary" | "secondary"; id?: string }) {
  return (
    <section id={id} className={`section-y ${tone === "secondary" ? "bg-bg-secondary" : ""}`}>
      <div className="container-page">
        {title && (
          <div className="mb-10 max-w-2xl">
            <h2 className="text-2xl text-ink sm:text-3xl">{title}</h2>
            {subtitle && <p className="mt-2 text-ink-soft">{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
