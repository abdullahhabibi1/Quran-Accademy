import { PageHero } from "@/components/site/page-hero";
import { GlassCard } from "@/components/ui/glass-card";
import {
  FacebookIcon,
  InstagramIcon,
  LocationPinIcon,
  MailIcon,
  PhoneIcon,
  WhatsappIcon,
  YoutubeIcon,
} from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { contactDetails } from "@/lib/site-data";

const contactCards = [
  {
    label: "Phone",
    value: contactDetails.phone,
    href: `tel:${contactDetails.phone.replace(/\s+/g, "")}`,
    icon: PhoneIcon,
  },
  {
    label: "WhatsApp",
    value: contactDetails.whatsapp,
    href: "https://wa.me/923001234567",
    icon: WhatsappIcon,
  },
  {
    label: "Email",
    value: contactDetails.email,
    href: `mailto:${contactDetails.email}`,
    icon: MailIcon,
  },
  {
    label: "Address",
    value: contactDetails.address,
    href: "#",
    icon: LocationPinIcon,
  },
];

export default async function ContactPage({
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
        eyebrow="Contact Us"
        title="We Are Ready to Support Your Quran Learning Journey"
        description="Reach out for admissions support, schedule planning, and course guidance for students and families."
      />

      <section className="page-section px-4 pb-4 sm:px-6">
        <div className="section-container space-y-6">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {contactCards.map((card) => {
              const Icon = card.icon;
              return (
                <GlassCard key={card.label} className="space-y-3 p-5">
                  <span className="feature-icon">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
                    {card.label}
                  </p>
                  {card.label === "Address" ? (
                    <p className="text-sm font-semibold text-[var(--text-dark)]">{card.value}</p>
                  ) : (
                    <a href={card.href} target={card.label === "WhatsApp" ? "_blank" : undefined} rel="noreferrer" className="text-sm font-semibold text-[var(--text-dark)] hover:text-[var(--accent-secondary)]">
                      {card.value}
                    </a>
                  )}
                </GlassCard>
              );
            })}
          </div>

          <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
            <GlassCard className="p-6 sm:p-8">
              <form className="grid gap-4" aria-label="Contact form" action="/api/contact" method="post">
                <h2 className="font-heading text-3xl text-[var(--text-dark)]">Send Us a Message</h2>

                {submitted ? (
                  <p className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
                    Message submitted successfully. We will contact you soon.
                  </p>
                ) : null}

                {hasError ? (
                  <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
                    Could not submit your message. Please try again.
                  </p>
                ) : null}

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="form-field">
                    Full Name
                    <input type="text" name="fullName" required autoComplete="name" placeholder="Enter your full name" />
                  </label>
                  <label className="form-field">
                    Email
                    <input type="email" name="email" required autoComplete="email" placeholder="Enter email address" />
                  </label>
                </div>

                <label className="form-field">
                  Phone / WhatsApp
                  <input type="tel" name="phone" required autoComplete="tel" placeholder="Enter phone number" />
                </label>

                <label className="form-field">
                  Subject
                  <input type="text" name="subject" required placeholder="Admissions, courses, schedules, or support" />
                </label>

                <label className="form-field">
                  Message
                  <textarea name="message" rows={5} required placeholder="How may we assist you?" />
                </label>

                <button type="submit" className="btn-primary justify-center">
                  Submit Message
                </button>
              </form>
            </GlassCard>

            <GlassCard className="space-y-6 p-6 sm:p-8">
              <SectionHeading
                eyebrow="Support Block"
                title="Prefer Direct Messaging?"
                description="Our admissions and support desk is available on WhatsApp for quick guidance."
              />
              <a href="https://wa.me/923001234567" target="_blank" rel="noreferrer" className="btn-secondary">
                <WhatsappIcon className="h-4 w-4" />
                Open WhatsApp Chat
              </a>
              <div className="soft-divider" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
                  Social Placeholders
                </p>
                <div className="mt-3 flex gap-2">
                  <a href="#" aria-label="Facebook placeholder" className="social-link">
                    <FacebookIcon className="h-4 w-4" />
                  </a>
                  <a href="#" aria-label="Instagram placeholder" className="social-link">
                    <InstagramIcon className="h-4 w-4" />
                  </a>
                  <a href="#" aria-label="YouTube placeholder" className="social-link">
                    <YoutubeIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>
    </>
  );
}
