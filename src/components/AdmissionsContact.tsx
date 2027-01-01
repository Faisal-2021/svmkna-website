"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { CLASS_OPTIONS, SCHOOL } from "@/data/school";
import { Eyebrow, Reveal } from "@/components/MotionPrimitives";
import { BorderBeam, WarmAurora } from "@/components/ui/effects";

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  grade: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  fullName: "",
  email: "",
  phone: "",
  grade: "",
  message: "",
};

export function AdmissionsContact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hello Saraswati Vidya Mandir Agra,\nI would like to enquire about admission.\nName: ${form.fullName}\nClass: ${form.grade}\nPhone: ${form.phone}\nEmail: ${form.email}\nMessage: ${form.message || "Please share admission details."}`,
  );

  const mailtoLink = `mailto:${SCHOOL.email}?subject=${encodeURIComponent(
    `Admission Enquiry — ${form.grade || "SVM Agra"}`,
  )}&body=${whatsappText}`;

  const inputClass =
    "w-full rounded-sm border border-border-strong bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-maroon focus:outline-none focus:ring-2 focus:ring-saffron/30";

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#2A110F] py-20 text-[#FBF5EC] sm:py-28 lg:py-32"
    >
      {/* Aceternity WarmAurora ambient depth */}
      <WarmAurora className="opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6B87A]/40 to-transparent"
      />

      <div className="editorial-container relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Admissions Guidance & Direct Contact */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <Eyebrow light>Admissions &amp; Contact</Eyebrow>
              <Reveal delay={0.05}>
                <h2 className="mt-4 font-display text-[clamp(2rem,4.2vw,3.1rem)] font-semibold leading-[1.09] text-white">
                  Begin your child&rsquo;s journey with{" "}
                  <span className="italic text-gradient-gold-light">SVM Agra.</span>
                </h2>
              </Reveal>
              <p className="mt-5 text-[0.95rem] leading-[1.75] text-[#EFE3D2]/82">
                Share your enquiry using the form, or reach our school office directly by phone,
                WhatsApp, or email for admission details, campus visits, and transport routes.
              </p>

              {/* Contact Matrix */}
              <ul className="mt-8 space-y-4 border-t border-white/12 pt-7 text-sm">
                <li className="flex items-start gap-3.5">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-sm bg-white/10 text-[#F0C684]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E6B87A]">
                      Campus Address
                    </p>
                    <p className="mt-0.5 text-[#FBF5EC]">{SCHOOL.fullAddress}</p>
                    <a
                      href={SCHOOL.mapsDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs text-[#F0C684] hover:underline"
                    >
                      Open in Google Maps
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-sm bg-white/10 text-[#F0C684]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E6B87A]">
                      Phone
                    </p>
                    <a
                      href={SCHOOL.phoneHref}
                      className="mt-0.5 block font-medium text-[#FBF5EC] tabular-nums hover:text-[#F0C684]"
                    >
                      {SCHOOL.phone}
                    </a>
                  </div>
                </li>

                <li className="flex min-w-0 items-start gap-3.5">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-sm bg-white/10 text-[#F0C684]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E6B87A]">
                      Email
                    </p>
                    <a
                      href={SCHOOL.emailHref}
                      className="mt-0.5 block break-all font-medium text-[#FBF5EC] hover:text-[#F0C684]"
                    >
                      {SCHOOL.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-sm bg-white/10 text-[#F0C684]">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E6B87A]">
                      WhatsApp
                    </p>
                    <a
                      href={SCHOOL.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block font-medium text-[#FBF5EC] hover:text-[#F0C684]"
                    >
                      Chat with Admissions Desk
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            {/* Embedded Location Map — isolated stacking context below fixed header */}
            <div className="relative z-0 mt-8 isolate overflow-hidden rounded-sm border border-white/15 bg-[#2A1916]">
              <iframe
                title="Saraswati Vidya Mandir Senior Secondary School Kamla Nagar Agra location map"
                src={SCHOOL.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="relative z-0 block h-52 w-full border-0"
              />
            </div>
          </div>

          {/* Right: Ivory Enquiry Form */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-sm border border-[#E6B87A]/25 bg-card p-6 text-foreground shadow-editorial sm:p-9 lg:p-11">
              <BorderBeam duration={10} color="#C87B1B" />
              {submitted ? (
                <div className="py-10 text-center">
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-saffron-soft text-maroon">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-3xl font-semibold text-ink">
                    Enquiry ready to send
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                    Thank you, <strong className="text-foreground">{form.fullName}</strong>. Choose
                    how you would like to reach the school admissions desk right now with your
                    saved details for{" "}
                    <strong className="text-foreground">{form.grade || "admission"}</strong>.
                  </p>
                  <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
                    <a
                      href={`${SCHOOL.whatsappHref}?text=${whatsappText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-maroon-deep sm:w-auto"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Send on WhatsApp
                    </a>
                    <a
                      href={mailtoLink}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border-strong bg-surface px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-maroon hover:text-maroon sm:w-auto"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Send via Email
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(INITIAL_FORM);
                      setSubmitted(false);
                    }}
                    className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground underline-offset-4 hover:text-maroon hover:underline"
                  >
                    Edit or start a new enquiry
                  </button>
                </div>
              ) : (
                <>
                    <div className="min-w-0 border-b border-border pb-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-saffron">
                      Online Enquiry Form
                    </p>
                    <h3 className="mt-1.5 font-display text-3xl font-semibold text-ink">
                      Request admission information
                    </h3>
                    <p className="mt-1.5 text-xs text-muted-foreground">
                      Our admissions office will respond using the phone number or email you provide.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="mt-6 grid gap-5">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-foreground/85"
                      >
                        Full Name <span className="text-maroon">*</span>
                      </label>
                      <input
                        id="enquiry-name"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Enter parent or student full name"
                        className={inputClass}
                      />
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="enquiry-email"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-foreground/85"
                        >
                          Email <span className="text-maroon">*</span>
                        </label>
                        <input
                          id="enquiry-email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="Enter your email address"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-phone"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-foreground/85"
                        >
                          Phone Number <span className="text-maroon">*</span>
                        </label>
                        <input
                          id="enquiry-phone"
                          type="tel"
                          required
                          pattern="[0-9+\-\s]{10,15}"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="10-digit mobile number"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-class"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-foreground/85"
                      >
                        Class Interested In <span className="text-maroon">*</span>
                      </label>
                      <select
                        id="enquiry-class"
                        required
                        value={form.grade}
                        onChange={(e) => setForm({ ...form, grade: e.target.value })}
                        className={inputClass}
                      >
                        <option value="" disabled>
                          -- Select Class --
                        </option>
                        {CLASS_OPTIONS.map((cls) => (
                          <option key={cls} value={cls}>
                            {cls}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-message"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-foreground/85"
                      >
                        Enquiry Message
                      </label>
                      <textarea
                        id="enquiry-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Write your enquiry here (transport, campus visit, documents, etc.)"
                        className={inputClass}
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-maroon px-7 py-3.5 text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:bg-maroon-deep hover:shadow-card sm:w-auto sm:self-start"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Submit Enquiry
                    </button>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
