import { useState } from "react";
import { experiences } from "@/data/experiences";
import { featuredProjects, moreProjects } from "@/data/projects";
import { PUBLICATIONS, SELF } from "@/data/publications";
import { CERTIFICATIONS, EDUCATION } from "@/data/education";
import { GitHubIcon, SectionHead, SectionTitle, ShuttleBullet } from "@/components/flight/parts";

/* Display order for the projects grid, strongest first. */
const PROJECT_ORDER = [
  "Insider Reading",
  "Atlas Trading View",
  "Go Ledger",
  "Decyfer",
  "Aegis",
  "Baddie Match",
];

const projectsByTitle = new Map(
  [...featuredProjects, ...moreProjects].map((project) => [
    project.title,
    project,
  ]),
);
const allProjects = PROJECT_ORDER.map(
  (title) => projectsByTitle.get(title)!,
);

/* Counts in prose read as words; falls back to digits past ten. */
const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const spell = (n: number, capital = false) => {
  const word = WORDS[n] ?? String(n);
  return capital ? word[0].toUpperCase() + word.slice(1) : word;
};

/* Date ranges in the data use an en dash; the page shows a hyphen. */
const range = (text: string) => text.replace(/\s*\u2013\s*/g, " - ");

/* Most recent first: the role a recruiter weighs most is the current one. */
const timeline = [...experiences].reverse();

/** Experience as a closer look: a column of company pills, the picked one
    lit, and its role in the panel beside them. */
const ExperienceFrame = () => {
  const [picked, setPicked] = useState(0);
  const exp = timeline[picked];
  return (
    <div className="frame grid gap-5 p-3 sm:p-4 lg:grid-cols-[auto_1fr] lg:gap-10">
      <div role="tablist" aria-label="Internships" className="tab-pills">
        {timeline.map((e, i) => (
          <button
            key={e.id}
            type="button"
            role="tab"
            id={`exp-tab-${e.id}`}
            aria-selected={i === picked}
            aria-controls="exp-panel"
            tabIndex={i === picked ? 0 : -1}
            onClick={() => setPicked(i)}
            onKeyDown={(ev) => {
              // Tabs pattern: arrows move between internships, Home and End jump.
              const last = timeline.length - 1;
              const next = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: last }[ev.key];
              if (next === undefined) return;
              ev.preventDefault();
              const to = (next + timeline.length) % timeline.length;
              setPicked(to);
              document.getElementById(`exp-tab-${timeline[to].id}`)?.focus();
            }}
            className="tab-pill"
          >
            <span className="tab-pill-icon" aria-hidden>
              {i === picked ? "−" : "+"}
            </span>
            <span className="flex flex-col items-start text-left">
              {e.company}
              <span className="tab-pill-date">{range(e.periodShort)}</span>
            </span>
          </button>
        ))}
      </div>

      <div
        id="exp-panel"
        role="tabpanel"
        aria-labelledby={`exp-tab-${exp.id}`}
        key={exp.id}
        className="tab-panel min-w-0 px-3 pb-5 sm:px-4 lg:min-h-[26rem] lg:py-6 lg:pr-8"
      >
        <div className="flex items-start justify-between gap-5">
          <div className="min-w-0">
            <p className="text-xl font-medium tracking-[-0.02em] text-[var(--strong)] sm:text-2xl">
              {exp.role}
            </p>
            <p className="mt-1 text-sm text-[hsl(var(--line-dim))]">
              {exp.company}, {range(exp.periodShort)}, {exp.location}
            </p>
          </div>
          <img
            src={exp.logo}
            alt=""
            loading="lazy"
            decoding="async"
            className="full-colour h-auto max-h-12 w-auto max-w-[6rem] shrink-0 object-contain sm:max-h-14 sm:max-w-[7rem]"
          />
        </div>
        <ul className="mt-5 space-y-2">
          {exp.achievements.map((a) => (
            <li
              key={a}
              className="flex max-w-[65ch] items-start gap-2.5 text-[0.9375rem] leading-relaxed text-[hsl(var(--line-dim))]"
            >
              <ShuttleBullet />
              <span>{a}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {exp.skills.map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const Career = () => {
  return (
    <section id="career" className="page-section">
      <div className="mx-auto max-w-[76rem] px-5 sm:px-8">
        <div className="reveal">
          <SectionHead
            title="Career"
            lede={`${spell(experiences.length, true)} internships across AI, data and infrastructure, the projects I build on my own time, and ${spell(PUBLICATIONS.length)} NeurIPS 2026 workshop papers.`}
          />
        </div>

        {/* ── Experience ─────────────────────────────────────────────── */}
        <div className="reveal">
          <SectionTitle
            title="Experience"
            aside={<span className="text-sm text-[hsl(var(--line-faint))]">{timeline.length} roles</span>}
          />
          <ExperienceFrame />
        </div>

        {/* ── Projects ───────────────────────────────────────────────── */}
        <div className="reveal mt-20">
          <SectionTitle
            title="Projects"
            aside={
              <a
                href="https://github.com/michael-jw-ji"
                target="_blank"
                rel="noopener noreferrer"
                className="draw-underline text-sm text-[hsl(var(--line-dim))]"
              >
                All repositories
              </a>
            }
          />
          <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {allProjects.map((p) => (
              <li key={p.id} className="card project-card p-3">
                {p.image && (
                  <img
                    src={p.image}
                    alt={`${p.title} screenshot`}
                    loading="lazy"
                    decoding="async"
                    className="project-shot full-colour w-full rounded-xl border border-[hsl(var(--rule))] object-cover object-top"
                  />
                )}
                <div className="min-w-0 sm:px-2 sm:pb-2">
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                    <h4 className="font-medium text-[var(--strong)]">{p.title}</h4>
                    {p.github && p.github !== "#" ? (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.title} on GitHub`}
                        className="project-link inline-flex items-center gap-1.5 text-xs text-[hsl(var(--line-dim))]"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    ) : (
                      <span className="text-xs text-[hsl(var(--line-faint))]">Private</span>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[hsl(var(--line))]">
                    {p.description}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[hsl(var(--line-faint))]">
                    {p.tech.slice(0, 6).join(", ")}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Publications ───────────────────────────────────────────── */}
        <div className="reveal mt-20">
          <SectionTitle title="Research" />
          <ol className="grid gap-x-10 gap-y-8 md:grid-cols-2">
            {PUBLICATIONS.map((pub) => (
              <li key={pub.title} className="border-t border-[hsl(var(--rule-strong))] pt-5">
                <h4 className="font-medium leading-snug text-[var(--strong)] sm:text-lg">
                  {pub.title}
                </h4>
                <p className="mt-1.5 text-sm slash-copper">
                  {pub.venue} ({pub.venueShort}), NeurIPS {pub.year}
                </p>
                {/* The byline in submission order; his own name is lit so it
                    is findable without reordering anything. */}
                <p className="mt-2 text-sm leading-relaxed text-[hsl(var(--line-faint))]">
                  {pub.authors.map((name, n) => (
                    <span key={name}>
                      {n > 0 && ", "}
                      <span className={name === SELF ? "font-medium text-[hsl(var(--line))]" : undefined}>
                        {name}
                      </span>
                    </span>
                  ))}
                </p>
                {pub.links.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {pub.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="chip transition-colors hover:bg-[var(--strong)] hover:text-[var(--on-strong)]"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>

        {/* ── Education and certifications ───────────────────────────── */}
        <div className="reveal mt-20">
          <SectionTitle title="Education" />
          <div className="grid gap-x-10 gap-y-8 border-t border-[hsl(var(--rule-strong))] pt-5 md:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="font-medium text-[var(--strong)]">{EDUCATION.school}</p>
              <p className="mt-1 text-sm text-[hsl(var(--line-dim))]">{EDUCATION.degree}</p>
              <p className="mt-1 text-sm text-[hsl(var(--line-faint))]">{EDUCATION.period}</p>
              <ul className="mt-3 space-y-1">
                {EDUCATION.activities.map((activity) => (
                  <li key={activity} className="flex items-start gap-2.5 text-sm leading-relaxed text-[hsl(var(--line-dim))]">
                    <ShuttleBullet />
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* Certifications are supporting detail: one line per issuer
                with its course count, the courses on demand. */}
            <div className="space-y-2">
              {CERTIFICATIONS.map((cert) => (
                <details key={cert.issuer} className="season cert">
                  <summary className="flex items-center gap-3 rounded-xl py-1.5">
                    <img
                      src={cert.logo}
                      alt=""
                      width={28}
                      height={28}
                      loading="lazy"
                      decoding="async"
                      className="full-colour h-7 w-7 shrink-0 rounded-md object-cover"
                    />
                    <span className="mr-auto font-medium text-[var(--strong)]">
                      {cert.issuer} certifications{" "}
                      <span className="ml-1 text-sm font-normal text-[hsl(var(--line-faint))]">
                        {spell(cert.courses.length)} courses
                      </span>
                    </span>
                    <span className="season-icon tab-pill-icon text-[hsl(var(--line-dim))]" aria-hidden />
                  </summary>
                  <ul className="space-y-1 pb-2 pl-10 pt-1">
                    {cert.courses.map((course) => (
                      <li key={course} className="flex items-start gap-2.5 text-sm leading-relaxed text-[hsl(var(--line-dim))]">
                        <ShuttleBullet />
                        <span>{course}</span>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Career;
