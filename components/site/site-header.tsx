"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { ArrowRightIcon, CloseIcon, MenuIcon } from "@/components/ui/icons";

const headerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/courses", label: "Courses" },
  { href: "/teachers", label: "Tutors" },
  { href: "/fee-plans", label: "Fee Plans" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "WhatsApp" },
] as const;

function isCurrentPath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="reference-header">
      <div className="reference-top-strip">
        <p>Ignite your passion for Islamic education now.</p>
      </div>

      <div className="reference-nav-wrap">
        <div className="section-container reference-nav-row">
          <Link href="/" className="reference-brand">
            <Image
              src="/logo-mark.png"
              alt="Tehfeem Ul Quran Academy logo"
              width={46}
              height={46}
              className="reference-brand-mark"
              priority
            />
            <span className="reference-brand-text">Tehfeem Ul Quran Academy</span>
          </Link>

          <nav aria-label="Primary navigation" className="reference-desktop-nav">
            <ul>
              {headerLinks.map((item) => {
                const active = isCurrentPath(pathname, item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`reference-nav-link ${active ? "reference-nav-link-active" : ""}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <Link href="/contact" className="reference-enroll-btn">
            Enroll now
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            className="reference-mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="reference-mobile-menu"
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            <span className="sr-only">Toggle navigation menu</span>
          </button>
        </div>

        <div
          id="reference-mobile-menu"
          className={`section-container reference-mobile-nav ${menuOpen ? "reference-mobile-nav-open" : ""}`}
        >
          <ul>
            {headerLinks.map((item) => {
              const active = isCurrentPath(pathname, item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`reference-mobile-link ${active ? "reference-mobile-link-active" : ""}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </header>
  );
}
