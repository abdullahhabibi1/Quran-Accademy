import Link from "next/link";

import { PageHero } from "@/components/site/page-hero";
import { FAQAccordion } from "@/components/ui/faq-accordion";
import { GlassCard } from "@/components/ui/glass-card";
import { ArrowRightIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqs } from "@/lib/site-data";

export default function FAQPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Answers for Students, Parents, and Teacher Applicants"
        description="Explore common questions about courses, schedules, teacher options, admissions, and academy communication."
      />

      <section className="page-section px-4 pb-4 sm:px-6">
        <div className="section-container space-y-8">
          <GlassCard className="space-y-6 p-6 sm:p-8">
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title="Everything You Need Before Getting Started"
              description="Our FAQ is designed to keep admissions and onboarding clear and stress free."
            />
            <FAQAccordion items={faqs} />
          </GlassCard>

          <GlassCard className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="font-heading text-3xl text-[var(--text-dark)]">Still Need Assistance?</h2>
              <p className="mt-2 text-sm text-[color:rgba(79,73,76,0.86)]">
                Our team is available to guide you with courses, schedules, and admissions support.
              </p>
            </div>
            <Link href="/contact" className="btn-secondary">
              Contact Support
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </GlassCard>
        </div>
      </section>
    </>
  );
}
