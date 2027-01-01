"use client";

import type { MouseEvent } from "react";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { NAV_LINKS, SCHOOL } from "@/data/school";
import { usePreviewModal } from "@/components/PreviewModal";

const QUICK_LINKS = [
  { label: "Announcements", href: "#notices" },
  { label: "Official Downloads", href: "#notices" },
  { label: "Frequently Asked", href: "#faq" },
  { label: "Admission Enquiry", href: "#contact" },
] as const;

export function SiteFooter() {
  const { openPreview } = usePreviewModal();

  const handlePageLink = (e: MouseEvent<HTMLAnchorElement>, label: string) => {
    e.preventDefault();
    openPreview(label);
  };

  return (
    <footer className="bg-[#16110F] text-[#EFE3D2]/82">
      <div className="editorial-container py-16 lg:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <img
                src={SCHOOL.logo}
                alt="Saraswati Vidya Mandir Vidya Bharati emblem"
                className="h-16 w-auto shrink-0 object-contain drop-shadow-sm"
              />
              <div>
                <p className="font-display text-2xl font-semibold text-white leading-tight">
                  {SCHOOL.shortName}
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#E6B87A]">
                  Senior Secondary School · Agra
                </p>
              </div>
            </div>
            <p className="mt-5 font-devanagari text-base text-[#F0C684]">
              {SCHOOL.mottoDevanagari}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#E6D7C3]/70">
              Affiliated to the Central Board of Secondary Education (CBSE), Affiliation No.{" "}
              <span className="tabular-nums text-[#F5EBDC]">{SCHOOL.affiliationNo}</span> · School
              Code <span className="tabular-nums text-[#F5EBDC]">{SCHOOL.schoolCode}</span>.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E6B87A]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handlePageLink(e, link.label)}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E6B87A]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handlePageLink(e, link.label)}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="sm:col-span-2 lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E6B87A]">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E6B87A]" aria-hidden="true" />
                <span>{SCHOOL.fullAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#E6B87A]" aria-hidden="true" />
                <a href={SCHOOL.phoneHref} className="tabular-nums transition-colors hover:text-white">
                  {SCHOOL.phone}
                </a>
              </li>
              <li className="flex min-w-0 items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#E6B87A]" aria-hidden="true" />
                <a href={SCHOOL.emailHref} className="break-all transition-colors hover:text-white">
                  {SCHOOL.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 text-xs text-[#E6D7C3]/60 sm:flex-row sm:items-center">
          <p className="leading-relaxed">
            © {new Date().getFullYear()} {SCHOOL.name}, Kamla Nagar, Agra. All rights reserved.
          </p>
          <a
            href="#top"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E6B87A] transition-colors hover:text-white"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
