import Image from "next/image";
import Link from "next/link";

import { siteName } from "@/lib/site-data";

type AcademyLogoProps = {
  compact?: boolean;
  showText?: boolean;
};

export function AcademyLogo({ compact = false, showText = true }: AcademyLogoProps) {
  const size = showText ? (compact ? 42 : 56) : compact ? 92 : 108;

  return (
    <Link href="/" className="flex items-center gap-3 rounded-full focus-visible-ring">
      <Image
        src="/logo.jpeg"
        alt={`${siteName} official logo`}
        width={size}
        height={size}
        className={
          showText
            ? "rounded-full border border-white/60 shadow-[0_6px_16px_rgba(79,73,76,0.18)]"
            : "h-auto w-auto object-contain"
        }
        priority
      />
      {showText ? (
        <span className="flex flex-col leading-tight">
          <span className="font-heading text-xl font-semibold text-[var(--text-dark)]">{siteName}</span>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-secondary)]">
            Online Quran Learning
          </span>
        </span>
      ) : null}
    </Link>
  );
}
