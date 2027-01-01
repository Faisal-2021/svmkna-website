import { CREDENTIAL_STATS } from "@/data/school";
import { StatCounter } from "@/components/MotionPrimitives";
import { Marquee } from "@/components/ui/effects";

const MARQUEE_ITEMS = [
  "CBSE Affiliated · No. 2130136",
  "School Code · 60057",
  "8,541 sq. mtr. Campus",
  "NEP-Aligned Curriculum",
  "8 Science & Computer Labs",
  "62 Educators (19 PGT · 43 TGT)",
  "24×7 CCTV Monitored Campus",
  "GPS-Tracked School Buses",
  "CBSE SAFAL Server-Based Exams",
  "Student Parliament",
];

export function CredentialStrip() {
  return (
    <section
      aria-label="Verified institutional statistics"
      className="border-b border-[#6E1F1A]/40 bg-maroon-deep text-[#FBF5EC]"
    >
      <div className="editorial-container">
        <dl className="grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-6 lg:grid-cols-5">
          {CREDENTIAL_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`bg-maroon-deep px-3 py-5 sm:px-5 sm:py-6 lg:px-5 lg:py-8 xl:px-6 ${
                idx < 3 ? "sm:col-span-2 lg:col-span-1" : "sm:col-span-3 lg:col-span-1"
              } ${idx === CREDENTIAL_STATS.length - 1 ? "col-span-2 sm:col-span-3 lg:col-span-1" : ""}`}
            >
              <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E6B87A] sm:tracking-[0.2em]">
                {stat.label}
              </dt>
              <dd className="mt-1.5 whitespace-nowrap font-display text-[1.7rem] font-semibold leading-none tracking-tight text-white tabular-nums sm:text-[2rem] lg:text-[1.75rem] xl:text-[2.15rem]">
                {"numeric" in stat ? (
                  <>
                    <StatCounter value={stat.numeric} grouping={stat.numeric >= 1000} />
                    {stat.suffix && (
                      <span className="ml-1 text-sm font-normal text-[#E8D8C3] xl:text-base">
                        {stat.suffix}
                      </span>
                    )}
                  </>
                ) : (
                  stat.value
                )}
              </dd>
              <p className="mt-1.5 text-[11px] text-[#E8D8C3]/75 sm:text-xs">{stat.sub}</p>
            </div>
          ))}
        </dl>
      </div>

      {/* Magic UI Marquee — restrained verified accreditation & facility ribbon */}
      <div className="border-t border-white/10 bg-[#3B100D] py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#E8D4BA]/85">
        <Marquee duration={46}>
          {MARQUEE_ITEMS.map((item) => (
            <span key={item} className="flex items-center whitespace-nowrap">
              <span className="px-6 sm:px-8">{item}</span>
              <span
                aria-hidden="true"
                className="h-1 w-1 shrink-0 rounded-full bg-[#E6B87A]/70"
              />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
