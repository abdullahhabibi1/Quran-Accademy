import { PageHero } from "@/components/site/page-hero";
import { GlassCard } from "@/components/ui/glass-card";

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="This demo policy explains how Tehfeem UL Quran Academy may handle admissions and communication data."
      />
      <section className="page-section px-4 pb-4 sm:px-6">
        <div className="section-container">
          <GlassCard className="space-y-4 p-6 sm:p-8">
            <h2 className="font-heading text-3xl text-[var(--text-dark)]">Information Handling</h2>
            <p className="text-sm leading-relaxed text-[color:rgba(79,73,76,0.86)]">
              We collect only the details needed for student onboarding, scheduling, and communication. Data is used
              responsibly to support educational services and is not sold to third parties.
            </p>
            <p className="text-sm leading-relaxed text-[color:rgba(79,73,76,0.86)]">
              Families can contact the academy to request updates or removal of shared information where applicable.
            </p>
          </GlassCard>
        </div>
      </section>
    </>
  );
}
