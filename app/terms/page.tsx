import { PageHero } from "@/components/site/page-hero";
import { GlassCard } from "@/components/ui/glass-card";

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms and Conditions"
        description="These demo terms outline expectations for classes, communication, and academy conduct."
      />
      <section className="page-section px-4 pb-4 sm:px-6">
        <div className="section-container">
          <GlassCard className="space-y-4 p-6 sm:p-8">
            <h2 className="font-heading text-3xl text-[var(--text-dark)]">Class and Conduct Terms</h2>
            <p className="text-sm leading-relaxed text-[color:rgba(79,73,76,0.86)]">
              Students and teachers are expected to attend sessions punctually, communicate respectfully, and maintain
              an appropriate online learning environment.
            </p>
            <p className="text-sm leading-relaxed text-[color:rgba(79,73,76,0.86)]">
              Fee plans, schedule adjustments, and faculty assignment may be refined based on student progress and
              operational requirements.
            </p>
          </GlassCard>
        </div>
      </section>
    </>
  );
}
