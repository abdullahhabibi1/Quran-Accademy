import Link from "next/link";

import { contactDetails } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="reference-footer">
      <div className="section-container">
        <div className="reference-footer-grid">
          <div>
            <h3>Tehfeem Ul Quran Academy</h3>
            <p>
              Premium Quranic learning for sisters, children, and families with
              a peaceful online environment.
            </p>
          </div>

          <div>
            <h4>Our Courses</h4>
            <ul>
              <li>
                <Link href="/courses">Basic Noorani Qaida</Link>
              </li>
              <li>
                <Link href="/courses">Quran Reading</Link>
              </li>
              <li>
                <Link href="/courses">Quran Translation</Link>
              </li>
              <li>
                <Link href="/courses">Rules of Tajweed</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Contact Us</h4>
            <ul>
              <li>
                <a href={`tel:${contactDetails.phone.replace(/\s+/g, "")}`}>
                  {contactDetails.phone}
                </a>
              </li>
              <li>
                <a href="https://wa.me/923001234567" target="_blank" rel="noreferrer">
                  {contactDetails.whatsapp}
                </a>
              </li>
              <li>
                <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
              </li>
              <li>{contactDetails.address}</li>
            </ul>
          </div>

          <div>
            <h4>Legal</h4>
            <ul>
              <li>
                <Link href="/privacy-policy">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms">Terms and Conditions</Link>
              </li>
            </ul>
          </div>
        </div>

        <p className="reference-footer-copy">
          © {new Date().getFullYear()} Tehfeem Ul Quran Academy. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
