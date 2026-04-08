import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
};

export function PageHero({ eyebrow, title, description, actions }: PageHeroProps) {
  return (
    <section className="px-4 pt-10 sm:px-6 sm:pt-14">
      <div className="section-container">
        <div className="glass-card page-hero-card px-6 py-10 sm:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="section-eyebrow justify-center">{eyebrow}</span>
            <h1 className="mt-4 font-heading text-4xl leading-tight text-[var(--text-dark)] sm:text-5xl">{title}</h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[color:rgba(79,73,76,0.88)] sm:text-lg">
              {description}
            </p>
            {actions ? <div className="mt-6 flex flex-wrap justify-center gap-3">{actions}</div> : null}
          </div>
        </div>
      </div>
    </section>
  );
}
