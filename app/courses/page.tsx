import Image from "next/image";
import Link from "next/link";

import {
  ArrowRightIcon,
  BookOpenIcon,
  CheckCircleIcon,
  ClockIcon,
  GlobeIcon,
  GraduationCapIcon,
  ShieldCheckIcon,
} from "@/components/ui/icons";

const programHighlights = [
  {
    title: "Qualified Female Teachers",
    description:
      "Expert instructors providing complete learning environment for ladies and children.",
    icon: GraduationCapIcon,
  },
  {
    title: "Safe & Family-Friendly",
    description:
      "Secure online classrooms tailored for the safety and comfort of your family.",
    icon: ShieldCheckIcon,
  },
  {
    title: "Flexible Schedules",
    description:
      "Learn at your own pace with timings that fit perfectly in your daily routine.",
    icon: ClockIcon,
  },
  {
    title: "Progress Tracking",
    description:
      "Regular assessments and reports to monitor your spiritual and academic growth.",
    icon: CheckCircleIcon,
  },
] as const;

const curriculumCourses = [
  {
    title: "Basic Noorani Qaida Course",
    description:
      "Master the Arabic alphabet and pronunciation from scratch for smooth Quran reading.",
    icon: BookOpenIcon,
  },
  {
    title: "Quran Reading Course",
    description:
      "Fluency in reading the Holy Quran with proper flow and recognition of complex words.",
    icon: BookOpenIcon,
  },
  {
    title: "Quran Memorization Course",
    description:
      "Dedicated Hifz program with structured revision cycles for long-term retention.",
    icon: CheckCircleIcon,
  },
  {
    title: "Quran Translation Course",
    description:
      "Understand deeper meanings and context of divine revelations through guided translation.",
    icon: GlobeIcon,
  },
  {
    title: "Rules of Tajweed Course",
    description:
      "Perfect your recitation by learning articulation points and beautiful Quranic phonetics.",
    icon: MusicNoteIcon,
  },
  {
    title: "Islamic Studies for Kids",
    description:
      "Comprehensive learning about Hadith, Duas, and Islamic history tailored for young minds.",
    icon: GraduationCapIcon,
  },
] as const;

const foundationPoints = [
  {
    title: "One-to-One Online Classes",
    description:
      "Individual live sessions ensure personal correction and every mistake addressed in real-time.",
    icon: PlayMarkIcon,
  },
  {
    title: "Structured Learning Path",
    description:
      "Step-by-step modules that build confidence as students progress through learning levels.",
    icon: ListStackIcon,
  },
  {
    title: "Kid-Friendly Teaching Style",
    description:
      "Engaging methods that make learning enjoyable for children, fostering a love for Quran.",
    icon: SmileRoundIcon,
  },
  {
    title: "Quranic & Islamic Foundation",
    description:
      "Beyond reading, we instill core Islamic values and ethics into every class.",
    icon: HomeBookIcon,
  },
] as const;

export default function CoursesPage() {
  return (
    <div className="courses-reference-page">
      <section className="courses-reference-shell courses-reference-hero">
        <div className="courses-reference-hero-grid">
          <div className="courses-reference-hero-copy">
            <p className="courses-reference-eyebrow">Our Programs</p>
            <h1>Courses Designed for Every Quran Learning Journey</h1>
            <p>
              From foundational reading to memorization, translation, tajweed,
              and Islamic studies, our academy offers personalized online
              learning for kids, adults, and families.
            </p>
            <div className="courses-reference-hero-actions">
              <Link href="/contact" className="courses-reference-btn courses-reference-btn-primary">
                Enroll Now
              </Link>
              <Link href="/courses" className="courses-reference-btn courses-reference-btn-ghost">
                Explore Courses
              </Link>
            </div>
          </div>

          <div className="courses-reference-hero-image-wrap">
            <Image
              src="/courses-hero-art.png"
              alt="Girl reading Quran in a serene mosque setting"
              className="courses-reference-hero-image"
              width={910}
              height={1280}
              sizes="(max-width: 1080px) 100vw, 44vw"
              quality={100}
              unoptimized
              priority
            />
          </div>
        </div>
      </section>

      <section className="courses-reference-shell courses-reference-highlight-wrap">
        <div className="courses-reference-highlight-grid">
          {programHighlights.map((item) => {
            const Icon = item.icon;

            return (
              <article key={item.title} className="courses-reference-highlight-card">
                <span className="courses-reference-highlight-icon">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="courses-reference-shell courses-reference-curriculum">
        <div className="courses-reference-curriculum-head">
          <h2>Curated Quranic Curriculum</h2>
          <span />
        </div>
        <div className="courses-reference-courses-grid">
          {curriculumCourses.map((course) => {
            const Icon = course.icon;

            return (
              <article key={course.title} className="courses-reference-course-card">
                <span className="courses-reference-course-icon">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <Link href="/contact" className="courses-reference-learn-more">
                  Learn More
                  <ArrowRightIcon className="h-3 w-3" />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="courses-reference-shell courses-reference-care">
        <div className="courses-reference-care-card">
          <div className="courses-reference-care-image-wrap">
            <Image
              src="/second-attached-image.png"
              alt="Quran study setup on a calm learning desk"
              className="courses-reference-care-image"
              width={1024}
              height={558}
              sizes="(max-width: 1080px) 100vw, 40vw"
              quality={100}
            />
          </div>
          <div className="courses-reference-care-copy">
            <h2>Personalized Quran Learning With Care</h2>
            <p>
              Each course is designed to match the learner&apos;s age, level,
              pace, and goals with one-to-one online guidance. We believe in a
              nurturing environment where students feel encouraged to explore
              their faith.
            </p>
            <p className="courses-reference-care-badge">
              <CheckCircleIcon className="h-3.5 w-3.5" />
              Certified Tutors
            </p>
          </div>
        </div>
      </section>

      <section className="courses-reference-shell courses-reference-foundation">
        <div className="courses-reference-foundation-grid">
          <div>
            <h2>Elevating Your Spiritual Foundation</h2>
            <ul className="courses-reference-foundation-list">
              {foundationPoints.map((item) => {
                const Icon = item.icon;

                return (
                  <li key={item.title}>
                    <span className="courses-reference-foundation-icon">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="courses-reference-foundation-image-wrap">
            <Image
              src="/vision-quran.jpg"
              alt="Quran learner illustration for spiritual growth section"
              className="courses-reference-foundation-image"
              width={1600}
              height={1143}
              sizes="(max-width: 1080px) 100vw, 38vw"
              quality={100}
            />
          </div>
        </div>
      </section>

      <section className="courses-reference-shell courses-reference-cta-wrap">
        <div className="courses-reference-cta-card">
          <h2>Start Your Quran Learning Journey Today</h2>
          <p>
            Join Tehfeem UL Quran Academy and experience meaningful, flexible,
            and spiritually enriching online education tailored for your family.
          </p>
          <div className="courses-reference-cta-actions">
            <Link href="/contact" className="courses-reference-btn courses-reference-btn-light">
              Enroll Now
            </Link>
            <Link href="/contact" className="courses-reference-btn courses-reference-btn-outline-light">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function MusicNoteIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className}>
      <path d="M11 5v10.4a2.4 2.4 0 1 1-1.2-2.1" />
      <path d="M11 7.5 18.5 6v9.4a2.4 2.4 0 1 1-1.2-2.1" />
    </svg>
  );
}

function PlayMarkIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className}>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ListStackIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className}>
      <path d="M5 7h14" />
      <path d="M5 12h10" />
      <path d="M5 17h8" />
      <circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function SmileRoundIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M9.2 15a4.3 4.3 0 0 0 5.6 0" />
      <circle cx="9.4" cy="10" r=".6" fill="currentColor" stroke="none" />
      <circle cx="14.6" cy="10" r=".6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function HomeBookIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className}>
      <path d="m3 10 9-6 9 6" />
      <path d="M5.5 9.5v10h13v-10" />
      <path d="M9 13h6v6H9z" />
      <path d="M9 13V9.8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V13" />
    </svg>
  );
}
