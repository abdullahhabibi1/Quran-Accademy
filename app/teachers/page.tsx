import Link from "next/link";
import Image from "next/image";

import { PageHero } from "@/components/site/page-hero";
import { GlassCard } from "@/components/ui/glass-card";
import { ArrowRightIcon, ClockIcon, GlobeIcon, GraduationCapIcon, UsersIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { teacherProfiles, teachersIllustrationUrl } from "@/lib/site-data";

const femaleTeachers = teacherProfiles.filter((teacher) => teacher.category.includes("Female"));

function TeacherCard({
  name,
  category,
  specialization,
  languages,
  experience,
  availability,
}: {
  name: string;
  category: string;
  specialization: string;
  languages: string;
  experience: string;
  availability: string;
}) {
  return (
    <GlassCard className="space-y-4 p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="teacher-category">{category}</p>
        <GraduationCapIcon className="h-5 w-5 text-[var(--accent-secondary)]" />
      </div>
      <h3 className="text-2xl font-heading text-[var(--text-dark)]">{name}</h3>
      <p className="text-sm leading-relaxed text-[color:rgba(79,73,76,0.84)]">{specialization}</p>
      <ul className="space-y-2 text-sm text-[color:rgba(79,73,76,0.84)]">
        <li className="flex items-center gap-2">
          <GlobeIcon className="h-4 w-4 shrink-0 text-[var(--accent-secondary)]" />
          <span>
            <strong>Languages:</strong> {languages}
          </span>
        </li>
        <li className="flex items-center gap-2">
          <UsersIcon className="h-4 w-4 shrink-0 text-[var(--accent-secondary)]" />
          <span>
            <strong>Experience:</strong> {experience}
          </span>
        </li>
        <li className="flex items-center gap-2">
          <ClockIcon className="h-4 w-4 shrink-0 text-[var(--accent-secondary)]" />
          <span>
            <strong>Availability:</strong> {availability}
          </span>
        </li>
      </ul>
    </GlassCard>
  );
}

export default function TeachersPage() {
  return (
    <>
      <PageHero
        eyebrow="Teachers"
        title="Experienced Female Quran Teachers You Can Trust"
        description="Our instructors combine sound Islamic teaching etiquette, strong subject expertise, and a student-centered mentoring style."
        actions={
          <>
            <Link href="/teacher-apply" className="btn-primary">
              Teacher Apply
            </Link>
          </>
        }
      />

      <section className="page-section px-4 sm:px-6">
        <div className="section-container">
          <GlassCard className="grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="rounded-3xl bg-white/52 p-4">
              <Image
                src={teachersIllustrationUrl}
                alt="Teacher illustration inspired by Storyset Teachers Day amico style"
                className="h-full w-full object-contain"
                width={880}
                height={720}
                unoptimized
              />
            </div>
            <div className="space-y-4">
              <SectionHeading
                eyebrow="Faculty Standards"
                title="Professional, Warm, and Student-Focused Teaching Team"
                description="Each teacher profile highlights specialization, language support, teaching experience, and available timings for better family decisions."
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <p className="info-chip">Dedicated female teacher options</p>
                <p className="info-chip">Tajweed and Hifz-focused specialists</p>
                <p className="info-chip">Child-friendly communication approach</p>
                <p className="info-chip">Flexible class slot availability</p>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      <section className="page-section px-4 pb-4 sm:px-6">
        <div className="section-container space-y-8">
          <SectionHeading
            eyebrow="Female Teachers"
            title="Qualified Female Instructors"
            description="Comfortable and respectful sessions for sisters, mothers, and young girls with experienced female educators."
          />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {femaleTeachers.map((teacher) => (
              <TeacherCard key={teacher.name} {...teacher} />
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/teacher-apply" className="btn-primary">
              Apply as Teacher
            </Link>
            <Link href="/contact" className="btn-secondary">
              Ask About Faculty
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
