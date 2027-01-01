"use client";

import { useState } from "react";
import { ChevronDown, Search, ShieldCheck } from "lucide-react";
import { MPD_ROWS, SCHOOL } from "@/data/school";
import { EditorialHeading, Eyebrow, Reveal } from "@/components/MotionPrimitives";
import { cn } from "@/lib/utils";

export function MandatoryDisclosure() {
  const [expanded, setExpanded] = useState(true);
  const [query, setQuery] = useState("");

  const filtered = query.trim()
    ? MPD_ROWS.filter(
        (r) =>
          r.info.toLowerCase().includes(query.toLowerCase()) ||
          r.value.toLowerCase().includes(query.toLowerCase()),
      )
    : MPD_ROWS;

  return (
    <section id="disclosure" className="bg-background py-20 sm:py-28 lg:py-32">
      <div className="editorial-container">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>Transparency &amp; Compliance</Eyebrow>
            <EditorialHeading
              as="h2"
              text="Mandatory public disclosure"
              className="mt-4 font-display text-4xl font-semibold leading-[1.08] text-ink sm:text-5xl"
            />
            <p className="mt-3 text-sm text-muted-foreground">
              Published pursuant to CBSE Circular No. 09/2021 · Affiliation No.{" "}
              <strong className="font-semibold text-foreground tabular-nums">
                {SCHOOL.affiliationNo}
              </strong>{" "}
              · School Code{" "}
              <strong className="font-semibold text-foreground tabular-nums">
                {SCHOOL.schoolCode}
              </strong>
            </p>
          </div>

          <div className="flex w-full flex-col gap-2.5 sm:flex-row sm:items-center lg:col-span-5 lg:justify-end">
            <div className="relative w-full sm:flex-1 lg:max-w-xs">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (!expanded) setExpanded(true);
                }}
                placeholder="Filter disclosure fields..."
                aria-label="Filter mandatory public disclosure table"
                className="w-full rounded-full border border-border-strong bg-card py-2.5 pr-4 pl-10 text-xs text-foreground placeholder:text-muted-foreground focus:border-maroon focus:outline-none focus:ring-2 focus:ring-saffron/30"
              />
            </div>

            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-maroon hover:text-maroon sm:w-auto"
            >
              <span>{expanded ? "Collapse" : "View Table"}</span>
              <ChevronDown
                className={cn("h-4 w-4 transition-transform duration-300", expanded && "rotate-180")}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Key Snapshot Strip */}
        <Reveal delay={0.06} className="mt-10 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Affiliation No.", value: SCHOOL.affiliationNo },
            { label: "School Code", value: SCHOOL.schoolCode },
            { label: "Campus Area", value: "8,541 sq. mtr." },
            { label: "Faculty Strength", value: "62 (19 PGT · 43 TGT)" },
          ].map((item) => (
            <div key={item.label} className="flex min-w-0 items-center justify-between gap-3 bg-card px-4 py-4 xl:px-5">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  {item.label}
                </p>
                <p className="mt-1 font-display text-lg font-semibold leading-snug text-maroon-deep tabular-nums xl:text-xl">
                  {item.value}
                </p>
              </div>
              <ShieldCheck className="h-5 w-5 shrink-0 text-saffron/70" aria-hidden="true" />
            </div>
          ))}
        </Reveal>

        {/* Full Disclosure Ledger — table on md+, clean stacked cards on mobile */}
        {expanded && (
          <div className="mt-6 overflow-hidden rounded-sm border border-border bg-card shadow-soft">
            {/* Mobile stacked list (zero horizontal scrolling) */}
            <ul className="divide-y divide-border md:hidden">
              {filtered.map((row) => (
                <li key={row.sl} className="px-4 py-3.5">
                  <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-saffron tabular-nums">
                    <span>#{row.sl}</span>
                    <span className="h-px w-3 bg-saffron/40" aria-hidden="true" />
                    <span className="text-muted-foreground">{row.info}</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-ink tabular-nums">{row.value}</p>
                </li>
              ))}
              {filtered.length === 0 && (
                <li className="px-4 py-8 text-center text-sm text-muted-foreground">
                  No disclosure entries match &ldquo;{query}&rdquo;.
                </li>
              )}
            </ul>

            {/* Desktop table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-surface text-[11px] font-semibold uppercase tracking-[0.18em] text-maroon-deep">
                    <th className="w-20 px-5 py-3.5">Sl. No.</th>
                    <th className="w-1/2 px-5 py-3.5">Information</th>
                    <th className="px-5 py-3.5">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map((row) => (
                    <tr key={row.sl} className="transition-colors hover:bg-ivory">
                      <td className="px-5 py-3.5 font-mono text-xs text-muted-foreground tabular-nums">
                        {row.sl}
                      </td>
                      <td className="px-5 py-3.5 font-medium text-foreground/90">{row.info}</td>
                      <td className="px-5 py-3.5 text-muted-foreground tabular-nums">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={3} className="px-5 py-8 text-center text-sm text-muted-foreground">
                        No disclosure entries match &ldquo;{query}&rdquo;.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="border-t border-border bg-surface/70 px-5 py-3 text-[11px] text-muted-foreground">
              Note: Information above reflects the published Mandatory Public Disclosure record
              (Circular No. 09/2021) on svmkna.in. Contact the school office at{" "}
              <a href={SCHOOL.phoneHref} className="font-medium text-maroon hover:underline tabular-nums">
                {SCHOOL.phone}
              </a>{" "}
              for certified physical copies or updated annexures.
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
