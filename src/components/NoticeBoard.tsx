import { ArrowRight, Bell, Download, FileText, FolderOpen } from "lucide-react";
import { DOWNLOADS, NOTICES, SCHOOL } from "@/data/school";
import { Eyebrow, Reveal } from "@/components/MotionPrimitives";
import { SpotlightCard, TracingBeam } from "@/components/ui/effects";

export function NoticeBoard() {
  const featured = NOTICES.find((n) => n.featured) ?? NOTICES[0];
  const rest = NOTICES.filter((n) => n.id !== featured.id);

  return (
    <section id="notices" className="border-y border-border bg-surface py-20 sm:py-24 lg:py-28">
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-6 border-b border-border-strong/70 pb-8 lg:flex-row lg:items-end">
          <div className="min-w-0">
            <Eyebrow>Notice Board &amp; Resources</Eyebrow>
            <Reveal delay={0.05}>
              <h2 className="mt-4 font-display text-[clamp(2rem,4.2vw,3.05rem)] font-semibold leading-[1.1] text-ink">
                Important notices &amp;{" "}
                <span className="italic text-gradient-gold">parent downloads</span>
              </h2>
            </Reveal>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2.5 sm:gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-maroon px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-maroon-deep sm:text-xs"
            >
              Admission Enquiry
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Notices Column */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              <Bell className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
              <span>Announcements</span>
            </div>

            <Reveal className="mt-5">
              <article className="rounded-sm border border-maroon/25 bg-maroon-deep p-6 text-[#FBF5EC] shadow-card sm:p-7">
                <span className="inline-block rounded-full bg-[#E6B87A] px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#261410]">
                  {featured.tag}
                </span>
                <h3 className="mt-4 font-display text-3xl font-semibold text-white">
                  {featured.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#EFE3D2]/85">
                  {featured.detail}
                </p>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F1C98B] transition-colors hover:text-white"
                >
                  Submit Admission Enquiry
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </article>
            </Reveal>

            <TracingBeam className="mt-4">
              <ul className="divide-y divide-border rounded-sm border border-border bg-card">
                {rest.map((notice) => (
                  <li
                    key={notice.id}
                    className="group relative flex items-start justify-between gap-4 px-5 py-4 transition-colors hover:bg-ivory"
                  >
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-saffron">
                        {notice.tag}
                      </span>
                      <p className="mt-1 font-display text-xl font-semibold text-ink transition-colors group-hover:text-maroon">
                        {notice.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                        {notice.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </TracingBeam>
          </div>

          {/* Official Documents Column */}
          <div className="lg:col-span-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                <FolderOpen className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
                <span>Official Documents</span>
              </div>
              <span className="text-[11px] text-muted-foreground">Prospectus PDF &amp; office copies</span>
            </div>

            <Reveal delay={0.1} className="mt-5 grid gap-3 sm:grid-cols-2">
              {DOWNLOADS.map((doc) => {
                const isDownload = Boolean(doc.downloadName);
                return (
                  <SpotlightCard
                    key={doc.title}
                    spotlightColor="rgba(200, 123, 27, 0.13)"
                    className={
                      isDownload
                        ? "h-full rounded-sm border border-maroon/35 bg-card shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-maroon hover:shadow-card"
                        : "h-full rounded-sm border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-maroon/40 hover:shadow-card"
                    }
                  >
                    <a
                      href={doc.href}
                      download={doc.downloadName}
                      className="group flex h-full flex-col justify-between p-5"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={
                              isDownload
                                ? "grid h-9 w-9 place-items-center rounded-sm bg-maroon text-white transition-colors group-hover:bg-maroon-deep"
                                : "grid h-9 w-9 place-items-center rounded-sm bg-saffron-soft text-maroon transition-colors group-hover:bg-maroon group-hover:text-white"
                            }
                          >
                            {isDownload ? (
                              <Download className="h-4 w-4" aria-hidden="true" />
                            ) : (
                              <FileText className="h-4 w-4" aria-hidden="true" />
                            )}
                          </span>
                          <span
                            className={
                              isDownload
                                ? "rounded-full bg-saffron-soft px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-maroon-deep"
                                : "text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground"
                            }
                          >
                            {doc.format}
                          </span>
                        </div>
                        <h3 className="mt-4 font-display text-xl font-semibold text-ink">
                          {doc.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                          {doc.description}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-maroon">
                        {isDownload ? "Download PDF" : "Request Copy"}
                        {isDownload ? (
                          <Download
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5"
                            aria-hidden="true"
                          />
                        ) : (
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        )}
                      </span>
                    </a>
                  </SpotlightCard>
                );
              })}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
