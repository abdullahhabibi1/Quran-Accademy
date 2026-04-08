import { PageHero } from "@/components/site/page-hero";
import { GlassCard } from "@/components/ui/glass-card";
import { CheckCircleIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";

const requirements = [
  "Strong Quran recitation with Tajweed accuracy",
  "Relevant teaching experience with children or adults",
  "Professional communication and class discipline",
  "Reliable internet setup and schedule commitment",
  "Respectful, values-driven approach to Quran education",
];

export default async function TeacherApplyPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const submitted = params.submitted === "1";
  const hasError = typeof params.error === "string";

  return (
    <>
      <PageHero
        eyebrow="Teacher Apply"
        title="Join Tehfeem UL Quran Academy as a Professional Quran Teacher"
        description="We welcome skilled female teachers who combine subject mastery with compassion, responsibility, and student care."
      />

      <section className="page-section px-4 pb-4 sm:px-6">
        <div className="section-container grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <GlassCard className="space-y-5 p-6 sm:p-8">
            <SectionHeading
              eyebrow="Teacher Requirements"
              title="What We Look For in Our Faculty"
              description="Our standards help us maintain a premium and reliable learning experience for students and families."
            />
            <ul className="space-y-3">
              {requirements.map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-2xl border border-white/50 bg-white/44 p-3">
                  <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-secondary)]" />
                  <span className="text-sm leading-relaxed text-[color:rgba(79,73,76,0.86)]">{item}</span>
                </li>
              ))}
            </ul>
          </GlassCard>

          <GlassCard className="p-6 sm:p-8">
            <form
              className="grid gap-4"
              aria-label="Teacher application form"
              action="/api/teacher-apply"
              method="post"
              encType="multipart/form-data"
            >
              <h2 className="font-heading text-3xl text-[var(--text-dark)]">Teacher Application Form</h2>

              {submitted ? (
                <p className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
                  Application submitted successfully. Our team will review and contact you.
                </p>
              ) : null}

              {hasError ? (
                <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
                  Could not submit your application. Please check the form and try again.
                </p>
              ) : null}

              <label className="form-field">
                Full Name
                <input type="text" name="fullName" required autoComplete="name" placeholder="Enter full name" />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="form-field">
                  Email
                  <input type="email" name="email" required autoComplete="email" placeholder="Enter email address" />
                </label>
                <label className="form-field">
                  Phone / WhatsApp Number
                  <input type="tel" name="phone" required autoComplete="tel" placeholder="Enter phone number" />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="form-field">
                  Qualification
                  <input type="text" name="qualification" required placeholder="Enter qualifications" />
                </label>
                <label className="form-field">
                  Experience
                  <input type="text" name="experience" required placeholder="Years and areas of experience" />
                </label>
              </div>

              <label className="form-field">
                Subjects Taught
                <input type="text" name="subjects" required placeholder="Tajweed, Hifz, Qaida, Translation, etc." />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="form-field">
                  Languages
                  <input type="text" name="languages" required placeholder="English, Urdu, Arabic, etc." />
                </label>
                <label className="form-field">
                  Available Timings
                  <input type="text" name="timings" required placeholder="Weekdays / Weekend slots" />
                </label>
              </div>

              <label className="form-field">
                Upload CV
                <input type="file" name="cv" accept=".pdf,.doc,.docx" required />
              </label>

              <label className="form-field">
                Introduction
                <textarea
                  name="introduction"
                  rows={5}
                  required
                  placeholder="Briefly introduce your teaching approach, strengths, and student profile preference."
                />
              </label>

              <button type="submit" className="btn-primary mt-1 justify-center">
                Submit Teacher Application
              </button>
            </form>
          </GlassCard>
        </div>
      </section>
    </>
  );
}
