import { Award, Cpu, MonitorPlay, Users } from "lucide-react";
import { ACHIEVEMENTS, PHILOSOPHY } from "@/data/school";
import { Eyebrow, Reveal } from "@/components/MotionPrimitives";
import { SpotlightCard } from "@/components/ui/effects";

const PILLAR_ICONS = [MonitorPlay, Users, Award, Cpu];

export function AcademicExcellence() {
  return (
    <section id="academics" className="bg-background py-20 sm:py-28 lg:py-32">
      <div className="editorial-container">
        {/* Section Intro */}
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>Academic Excellence</Eyebrow>
            <Reveal delay={0.05}>
              <h2 className="mt-4 font-display text-[clamp(2rem,4.2vw,3.1rem)] font-semibold leading-[1.1] text-ink">
                A strong, NEP-aligned curriculum built for{" "}
                <span className="italic text-gradient-gold">conceptual mastery.</span>
              </h2>
            </Reveal>
          </div>
          <p className="text-[0.95rem] leading-[1.75] text-muted-foreground lg:col-span-5">
            From early literacy and coding exposure to senior secondary sciences and practical
            research, our curriculum combines interactive classrooms, project-based learning,
            regular parent-teacher meets, and continuous assessment.
          </p>
        </div>

        {/* Editorial Bento Grid */}
        <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-12">
          {/* Featured Anchor: Smart Classroom Real Photo */}
          <Reveal className="lg:col-span-6 xl:col-span-7">
            <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-border bg-card shadow-card">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src="/images/opt/smart-classroom.jpg"
                  alt="Faculty member teaching chemistry concepts on an interactive smart board at SVM Agra"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-7 xl:p-8">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-saffron">
                    Pedagogy &amp; Digital Integration
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl">
                    Interactive, technology-enabled learning
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    Classrooms pair experienced teaching with interactive smart boards,
                    audio-visual lessons, online quizzes, remedial support, and direct
                    parent-school digital communication through our ERP system.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
                  {[
                    "Smart Board Classes",
                    "Project-Based Work",
                    "Concept Assessments",
                    "Art & Coding",
                    "Remedial Sessions",
                    "Regular PTMs",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border bg-surface px-3 py-1 text-[11px] font-medium text-foreground/85"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>

          {/* Right Stacked Trio — symmetric 2+1 on tablets (zero orphan!), 3 stacked on laptop/desktop */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6 lg:grid-cols-1 lg:grid-rows-3 xl:col-span-5">
            <Reveal delay={0.08} className="h-full">
              <article className="group grid h-full overflow-hidden rounded-sm border border-border bg-card lg:grid-cols-12">
                <div className="aspect-[16/10] overflow-hidden lg:col-span-5 lg:aspect-auto lg:h-full">
                  <img
                    src="/images/opt/science-lab.jpg"
                    alt="Chemistry laboratory practical at Saraswati Vidya Mandir Agra"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-col justify-center p-5 lg:col-span-7 xl:p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-saffron">
                    8 Laboratories
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-ink xl:text-2xl">
                    Practical Science &amp; Computing
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    Dedicated Physics, Chemistry, Biology, Composite, Maths, Language, and
                    Computer labs built for hands-on experimentation.
                  </p>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.14} className="h-full">
              <article className="group grid h-full overflow-hidden rounded-sm border border-border bg-card lg:grid-cols-12">
                <div className="aspect-[16/10] overflow-hidden lg:col-span-5 lg:aspect-auto lg:h-full">
                  <img
                    src="/images/opt/library.jpg"
                    alt="Blazer-clad students reading inside the SVM Kamla Nagar library"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-col justify-center p-5 lg:col-span-7 xl:p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-saffron">
                    Reading Culture
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-ink xl:text-2xl">
                    Library &amp; Digital Catalog
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    Age-appropriate literature, periodicals, e-resources, and weekly library
                    periods in a quiet, well-stocked reading space.
                  </p>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.2} className="h-full sm:col-span-2 lg:col-span-1">
              <article className="group grid h-full overflow-hidden rounded-sm border border-border bg-card sm:grid-cols-12">
                <div className="aspect-[16/10] overflow-hidden sm:col-span-5 sm:aspect-auto sm:h-full">
                  <img
                    src="/images/opt/computer-lab.jpg"
                    alt="Students working on desktop computers in the SVM computer lab"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-col justify-center p-5 sm:col-span-7 xl:p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-saffron">
                    Digital Literacy
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-ink xl:text-2xl">
                    Computer Lab &amp; Internet
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    High-speed campus internet supporting coding, multimedia projects, and
                    interdisciplinary research.
                  </p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>

        {/* 4 Core Pillars with React Bits SpotlightCard */}
        <div className="mt-14 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {PHILOSOPHY.pedagogy.map((item, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <SpotlightCard
                key={item.title}
                spotlightColor="rgba(200, 123, 27, 0.12)"
                className="h-full bg-card"
              >
                <div className="h-full p-6 sm:p-7">
                  <span className="grid h-10 w-10 place-items-center rounded-sm bg-maroon-soft text-maroon">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Verified Achievements Ledger */}
        <Reveal delay={0.12} className="mt-16 border-t border-border pt-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-maroon">
                School Highlights
              </p>
              <h3 className="mt-2 font-display text-3xl font-semibold text-ink">
                Verified milestones &amp; achievements
              </h3>
            </div>
            <p className="max-w-sm text-xs text-muted-foreground">
              Academic, technological, and sporting milestones reported by Saraswati Vidya Mandir
              Senior Secondary School, Kamla Nagar.
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ACHIEVEMENTS.map((ach, i) => (
              <div
                key={ach.title}
                className="relative border-t-2 border-saffron/60 pt-5"
              >
                <span className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-saffron tabular-nums">
                  0{i + 1} · {ach.eyebrow}
                </span>
                <h4 className="mt-2 font-display text-2xl font-semibold text-ink leading-snug">
                  {ach.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {ach.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
