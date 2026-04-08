import Image from "next/image";
import Link from "next/link";

import {
  BookOpenIcon,
  CheckCircleIcon,
  GraduationCapIcon,
  ShieldCheckIcon,
} from "@/components/ui/icons";

const missionVisionCards = [
  {
    title: "Our Mission",
    description:
      "To offer high-quality Quran education online in a respectful and ethically guided environment for female learners.",
    icon: BookOpenIcon,
  },
  {
    title: "Our Vision",
    description:
      "To become a trusted global Quran academy for girls, women, and families seeking female-led Islamic learning.",
    icon: GraduationCapIcon,
  },
];

const coreValues = [
  {
    title: "Proper Quran Recitation",
    description: "Learn from trusted and experienced female Quran instructors.",
    icon: BookOpenIcon,
  },
  {
    title: "Tajweed & Understanding",
    description: "Enjoy a respectful and secure female-only learning space.",
    icon: GraduationCapIcon,
  },
  {
    title: "Islamic Character",
    description: "Build adab, akhlaq, and confidence through guided learning.",
    icon: ShieldCheckIcon,
  },
  {
    title: "Patience & Support",
    description: "Receive personalized guidance at your own pace with care.",
    icon: CheckCircleIcon,
  },
];

export default function AboutPage() {
  return (
    <div className="about-reference-page">
      <section className="about-reference-shell about-reference-hero">
        <div className="about-reference-card about-reference-hero-grid">
          <div className="about-reference-hero-copy">
            <h1>A Trusted Female-Only Online Quran Learning Environment</h1>
            <p>
              Tehfeem UL Quran Academy is dedicated to providing quality Quran
              education for girls, women, and families through a respectful,
              accessible, and spiritually uplifting online experience.
            </p>
            <div className="about-reference-actions">
              <Link href="/contact" className="about-reference-btn about-reference-btn-primary">
                Contact Us
              </Link>
              <Link href="/courses" className="about-reference-btn about-reference-btn-secondary">
                Explore Courses
              </Link>
            </div>
          </div>

          <div className="about-reference-hero-image-wrap">
            <Image
              src="/about-hero-illustration.png"
              alt="Illustrated Muslim girl reading Quran in a peaceful setting"
              className="about-reference-hero-image"
              width={900}
              height={1100}
              priority
            />
          </div>
        </div>
      </section>

      <section className="about-reference-shell about-reference-mid">
        <div className="about-reference-mid-grid">
          <article className="about-reference-panel">
            <h2>Mission & Vision</h2>
            <div className="about-reference-mini-grid">
              {missionVisionCards.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="about-reference-mini-card">
                    <span className="about-reference-mini-icon">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                );
              })}
            </div>
          </article>

          <article className="about-reference-panel about-reference-about-panel">
            <h2>About Tehfeem UL Quran Academy</h2>
            <p>
              Tehfeem UL Quran Academy is a female-only online academy focused
              on helping girls, women, and families succeed in their Quranic
              education. We provide a calm, respectful, and supportive learning
              environment with qualified female teachers.
            </p>
            <p>
              Our classes guide students through proper Quran reading, Tajweed
              mastery, memorization, and the cultivation of Islamic values, so
              learning remains accessible, trustworthy, and spiritually
              enriching.
            </p>
          </article>
        </div>
      </section>

      <section className="about-reference-shell about-reference-values">
        <h2>Our Teaching Purpose & Core Values</h2>
        <div className="about-reference-values-grid">
          {coreValues.map((item) => {
            const Icon = item.icon;

            return (
              <article key={item.title} className="about-reference-value-card">
                <span className="about-reference-value-icon">
                  <Icon className="h-6 w-6" />
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="about-reference-shell about-reference-bottom">
        <div className="about-reference-card about-reference-bottom-grid">
          <div className="about-reference-bottom-copy">
            <h2>A Female-Only Learning Environment</h2>
            <p>
              At Tehfeem UL Quran Academy, we offer a safe and comfortable
              space where women and girls can learn the Quran with experienced
              female teachers in a respectful and private online setting.
            </p>
            <p>
              Here, modesty, care, and trust remain at the heart of every
              class, helping students grow with confidence and consistency.
            </p>
          </div>

          <div className="about-reference-brand-card">
            <div className="about-reference-brand-head">
              <Image
                src="/logo-mark.png"
                alt="Tehfeem UL Quran Academy logo"
                width={122}
                height={122}
                className="about-reference-brand-logo"
              />
              <div>
                <h3>TEHFEEM UL QURAN ACADEMY</h3>
                <p>
                  Female-only online Quran learning with qualified teachers in a
                  respectful and spiritually uplifting environment.
                </p>
              </div>
            </div>

            <div className="about-reference-actions about-reference-actions-bottom">
              <Link href="/contact" className="about-reference-btn about-reference-btn-secondary">
                Contact Us
              </Link>
              <Link href="/courses" className="about-reference-btn about-reference-btn-primary">
                Explore Courses
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
