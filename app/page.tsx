import Image from "next/image";
import Link from "next/link";

import {
  ArrowRightIcon,
  BookOpenIcon,
  CheckCircleIcon,
  ClockIcon,
  GraduationCapIcon,
  ShieldCheckIcon,
} from "@/components/ui/icons";

const excellenceItems = [
  {
    title: "Qualified Female Teachers",
    description:
      "Experienced educators specializing in one-to-one online Quran sessions with care.",
    icon: GraduationCapIcon,
  },
  {
    title: "Safe & Family-Friendly",
    description:
      "A private and respectful classroom environment built around your family comfort.",
    icon: ShieldCheckIcon,
  },
  {
    title: "Flexible Schedules",
    description:
      "Class slots matched to your routine so learning remains simple and consistent.",
    icon: ClockIcon,
  },
  {
    title: "Progress Tracking",
    description:
      "Regular evaluations and parent updates to monitor growth in every lesson.",
    icon: CheckCircleIcon,
  },
];

const specializations = [
  {
    title: "Basic Noorani Qaida",
    description:
      "The essential foundation for kids and adults to begin Quran pronunciation with confidence.",
  },
  {
    title: "Quran Reading",
    description:
      "Improve fluent recitation and correction reading with daily supervised guidance.",
  },
  {
    title: "Quran Memorization",
    description:
      "Personalized Hifz programs to help you memorize and retain the words of Allah.",
  },
  {
    title: "Quran Translation",
    description:
      "Develop meaningful understanding of Quranic messages in a clear and simple style.",
  },
  {
    title: "Rules of Tajweed",
    description:
      "Master pronunciation rules for proper and beautiful recitation from the basics onward.",
  },
  {
    title: "Islamic Studies for Kids",
    description:
      "Interactive Islamic learning for children in Akhlaq, Seerah, and daily practices.",
  },
];

const journeySteps = [
  {
    title: "Book a Free Trial",
    description:
      "Speak with our coordinator and share your goals, preferred timings, and learner details.",
  },
  {
    title: "Select Your Plan",
    description:
      "Choose a tailored learning package according to your family schedule and level.",
  },
  {
    title: "Begin Learning",
    description:
      "Connect with your Quran tutor in personalized live sessions and track progress weekly.",
  },
];

const testimonials = [
  {
    quote:
      "Finding a female teacher who could accommodate my routine and guide me patiently was difficult until I discovered this academy. The quality of teaching and structure is exceptional.",
    author: "Sister Fatima",
    location: "United Kingdom",
  },
  {
    quote:
      "Alhamdulillah, the teachers are patient and always answer my questions with kindness. I regained my confidence and now study consistently in a peaceful way.",
    author: "Umm Abdullah",
    location: "Canada",
  },
];

const faqItems = [
  {
    question: "Is this academy only for females?",
    answer:
      "Our classes are open for families and individuals, with dedicated female tutor options available for sisters and children.",
  },
  {
    question: "Do I need any previous knowledge?",
    answer:
      "No prior background is required. We begin from your current level and provide a personalized learning plan.",
  },
  {
    question: "How are the classes conducted?",
    answer:
      "Classes are conducted one-to-one online with live teacher guidance, flexible timings, and regular progress checks.",
  },
  {
    question: "What are the fees for the courses?",
    answer:
      "Fee plans vary by class frequency and duration. Please visit Fee Plans or contact us for complete details.",
  },
];

export default function HomePage() {
  return (
    <div className="reference-home">
      <section className="reference-hero">
        <Image
          src="/hero-kaaba.jpg"
          alt="Holy Kaaba background for Quran academy"
          className="reference-hero-image"
          fill
          priority
        />
        <div className="reference-hero-overlay" />
        <div className="section-container reference-hero-content">
          <div className="reference-hero-card">
            <h1>Nurturing the Soul Through the Sacred Word.</h1>
            <p>
              Premium online Quranic education for sisters and children in a safe,
              supportive, and family-only environment.
            </p>
            <div className="reference-hero-actions">
              <Link href="/courses" className="reference-btn reference-btn-primary reference-btn-liquid">
                <span>Explore Courses</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="reference-section reference-soft">
        <div className="section-container">
          <div className="reference-heading reference-heading-center">
            <h2>Excellence in Tutelage</h2>
            <p>
              We provide a sanctuary for learning where tradition meets modern accessibility.
            </p>
          </div>
          <div className="reference-grid-four">
            {excellenceItems.map((item) => {
              const Icon = item.icon;

              return (
                <article key={item.title} className="reference-card">
                  <span className="reference-card-icon">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="reference-section">
        <div className="section-container">
          <div className="reference-vision">
            <div className="reference-vision-image-wrap">
              <Image
                src="/vision-illustration-hq.png"
                alt="Student learning Quran with focus and devotion"
                width={3200}
                height={2400}
                quality={100}
                className="reference-vision-image"
              />
              <div className="reference-vision-quote">
                <p>
                  &ldquo;The best among you are those who learn the Quran and
                  teach it.&rdquo;
                </p>
                <span>- Prophet Muhammad (PBUH)</span>
              </div>
            </div>
            <div className="reference-vision-content">
              <span className="reference-eyebrow">Academy Vision</span>
              <h2>Preserving Sacred Knowledge for Generations</h2>
              <p>
                Tehfeem UL Quran Academy was founded with the intention of
                providing a world-class educational platform exclusively for
                women and children. We understand the need for a private,
                respectful, and high-quality environment where students can
                flourish.
              </p>
              <div className="reference-vision-meta">
                <div>
                  <h3>Our Mission</h3>
                  <p>
                    To empower every household with the light of Quranic wisdom
                    through accessible digital learning.
                  </p>
                </div>
                <div>
                  <h3>Our Values</h3>
                  <p>
                    Integrity, Modesty, and Scholarly Excellence are the
                    pillars of our teaching philosophy.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="reference-section reference-soft">
        <div className="section-container">
          <div className="reference-heading reference-heading-row">
            <div>
              <h2>Our Specializations</h2>
              <p>
                Carefully built curriculum covering all major tracks with
                personalized teacher support.
              </p>
            </div>
            <Link href="/courses" className="reference-inline-link">
              View All Courses
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <div className="reference-grid-three">
            {specializations.map((item) => (
              <article key={item.title} className="reference-course-card">
                <span className="reference-course-icon">
                  <BookOpenIcon className="h-4 w-4" />
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="reference-section">
        <div className="section-container">
          <div className="reference-heading reference-heading-center">
            <h2>A Journey of Transformation</h2>
            <p>
              Begin your spiritual learning path with three simple and guided
              steps.
            </p>
          </div>
          <ol className="reference-timeline">
            {journeySteps.map((step, index) => (
              <li
                key={step.title}
                className={`reference-timeline-item ${index % 2 === 0 ? "reference-timeline-left" : "reference-timeline-right"}`}
              >
                <div className="reference-timeline-card">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
                <span className="reference-timeline-index">{index + 1}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="reference-section">
        <div className="section-container">
          <div className="reference-heading reference-heading-center">
            <h2>Kind Words from Our Sisters</h2>
            <p>A heartfelt experience from our students and mothers.</p>
          </div>
          <div className="reference-testimonials">
            {testimonials.map((testimonial) => (
              <article key={testimonial.author} className="reference-testimonial-card">
                <p>&ldquo;{testimonial.quote}&rdquo;</p>
                <div>
                  <h3>{testimonial.author}</h3>
                  <span>{testimonial.location}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="reference-section reference-soft">
        <div className="section-container reference-faq-wrap">
          <div className="reference-heading reference-heading-center">
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="reference-faq-list">
            {faqItems.map((item) => (
              <details key={item.question} className="reference-faq-item">
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="reference-cta">
        <Image
          src="/cta-kaaba.jpg"
          alt="Sacred call to begin Quran learning journey"
          className="reference-cta-image"
          fill
        />
        <div className="reference-cta-overlay" />
        <div className="section-container reference-cta-content">
          <h2>Begin Your Sacred Journey Today</h2>
          <p>
            Connect with our team on WhatsApp for an immediate consultation and
            book your free trial session.
          </p>
          <div className="reference-hero-actions">
            <a
              href="https://wa.me/923001234567"
              target="_blank"
              rel="noreferrer"
              className="reference-btn reference-btn-light"
            >
              WhatsApp Now
            </a>
            <Link href="/contact" className="reference-btn reference-btn-outline-light">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
