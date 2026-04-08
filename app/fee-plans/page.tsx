import Link from "next/link";

import { PageHero } from "@/components/site/page-hero";
import { GlassCard } from "@/components/ui/glass-card";
import { CheckCircleIcon, WhatsappIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { feePlans } from "@/lib/site-data";

export default function FeePlansPage() {
  return (
    <>
      <PageHero
        eyebrow="Fee Plans"
        title="Premium Monthly Packages Designed for Consistent Progress"
        description="Choose a plan that fits your schedule and learning goals. Every package includes one-to-one sessions and structured guidance."
        actions={
          <>
            <Link href="/contact" className="btn-primary">
              Contact Admissions
            </Link>
            <a href="https://wa.me/923001234567" target="_blank" rel="noreferrer" className="btn-secondary">
              <WhatsappIcon className="h-4 w-4" />
              WhatsApp for Guidance
            </a>
          </>
        }
      />

      <section className="page-section px-4 pb-4 sm:px-6">
        <div className="section-container space-y-8">
          <SectionHeading
            eyebrow="Monthly Packages"
            title="Flexible Plans for Individuals and Families"
            description="Pricing below is a professional placeholder structure and can be adjusted based on location, timings, and class duration."
            align="center"
          />

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {feePlans.map((plan, index) => (
              <GlassCard key={plan.name} className={`flex h-full flex-col p-6 ${index === 1 ? "plan-highlight" : ""}`}>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
                  {index === 1 ? "Most Balanced" : "Plan Option"}
                </p>
                <h2 className="mt-3 text-3xl font-heading text-[var(--text-dark)]">{plan.name}</h2>
                <p className="mt-2 text-2xl font-semibold text-[var(--accent-secondary)]">{plan.price}</p>
                <p className="mt-1 text-sm text-[color:rgba(79,73,76,0.84)]">{plan.details}</p>
                <p className="mt-3 text-sm leading-relaxed text-[color:rgba(79,73,76,0.86)]">{plan.suitableFor}</p>
                <ul className="mt-4 space-y-2 text-sm text-[color:rgba(79,73,76,0.86)]">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary)]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6">
                  <Link href="/contact" className="btn-primary w-full justify-center">
                    Discuss Plan
                  </Link>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
