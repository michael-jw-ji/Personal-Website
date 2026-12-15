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

/* Most recent first: the role a recruiter weighs most is the current one. */
const timeline = [...experiences].reverse();

/** Experience as a closer look: a column of company pills, the picked one
    lit, and its role in the panel beside them. */
const ExperienceFrame = () => {
  const [picked, setPicked] = useState(0);
  const exp = timeline[picked];
  return (
    <div className="frame grid gap-8 p-3 sm:p-4 lg:grid-cols-[auto_1fr] lg:gap-12">
      <div role="tablist" aria-label="Internships" className="tab-pills">
        {timeline.map((e, i) => (
          <button
            key={e.id}
            type="button"
            role="tab"
            id={`exp-tab-${e.id}`}
            aria-selected={i === picked}
            aria-controls="exp-panel"
            onClick={() => setPicked(i)}
            className="tab-pill"
          >
            <span className="tab-pill-icon" aria-hidden>
              {i === picked ? "−" : "+"}
            </span>
            {e.company}
          </button>
        ))}
      </div>

      <div
        id="exp-panel"
        role="tabpanel"
        aria-labelledby={`exp-tab-${exp.id}`}
        key={exp.id}
        className="tab-panel min-w-0 px-3 pb-6 sm:px-4 lg:min-h-[30rem] lg:py-8 lg:pr-10"
      >
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <p className="text-sm text-[hsl(var(--line-faint))]">
              {exp.periodShort}, {exp.location}
            </p>
            <p className="mt-2 text-2xl font-medium tracking-[-0.02em] text-[var(--strong)]">
              {exp.role}
            </p>
            <p className="mt-1 text-[hsl(var(--line-dim))]">{exp.company}</p>
          </div>
          <img
            src={exp.logo}
            alt=""
            loading="lazy"
            decoding="async"
            className="full-colour h-auto max-h-20 w-auto max-w-[9rem] object-contain"
          />
        </div>
        <ul className="mt-7 space-y-2.5">
          {exp.achievements.map((a) => (
            <li
              key={a}
              className="flex max-w-[74ch] items-start gap-2.5 text-[0.9375rem] leading-relaxed text-[hsl(var(--line-dim))]"
            >
              <ShuttleBullet />
              <span>{a}</span>
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap gap-2">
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
        <div className="reveal mt-28">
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
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {allProjects.map((p) => (
              <li key={p.id} className="card flex min-h-[17rem] flex-col p-3">
                <div className="flex items-center justify-between gap-3">
                  <h4 className="glass-label">{p.title}</h4>
                  {p.github && p.github !== "#" ? (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-label inline-flex items-center gap-1.5 transition-colors hover:bg-[var(--strong)] hover:text-[var(--on-strong)]"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  ) : (
                    <span className="glass-label text-[hsl(var(--line-faint))]">Private</span>
                  )}
                </div>
                {p.image && (
                  <img
                    src={p.image}
                    alt={`${p.title} screenshot`}
                    loading="lazy"
                    decoding="async"
                    className="mt-3 aspect-[16/10] w-full rounded-xl border border-[hsl(var(--rule))] object-cover object-top"
                  />
                )}
                <div className={`mt-auto px-3 pb-3 ${p.image ? "pt-5" : "pt-10"}`}>
                  <p className="text-[0.9375rem] leading-relaxed text-[hsl(var(--line))]">
                    {p.description}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[hsl(var(--line-faint))]">
                    {p.tech.slice(0, 6).join(", ")}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Publications ───────────────────────────────────────────── */}
        <div className="reveal mt-28">
          <SectionTitle title="Research" />
          <ol className="grid gap-x-10 gap-y-12 md:grid-cols-2">
            {PUBLICATIONS.map((pub) => (
              <li key={pub.title} className="border-t border-[hsl(var(--rule-strong))] pt-6">
                <p className="text-sm slash-copper">
                  {pub.venueShort}, {pub.year}
                </p>
                <h4 className="mt-3 text-lg font-medium leading-snug text-[var(--strong)]">
                  {pub.title}
                </h4>
                {/* The byline in submission order; his own name is lit so it
                    is findable without reordering anything. */}
                <p className="mt-3 text-sm leading-relaxed text-[hsl(var(--line-faint))]">
                  {pub.authors.map((name, n) => (
                    <span key={name}>
                      {n > 0 && ", "}
                      <span className={name === SELF ? "font-medium text-[hsl(var(--line))]" : undefined}>
                        {name}
                      </span>
                    </span>
                  ))}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[hsl(var(--line-dim))]">
                  {pub.venue}, NeurIPS {pub.year}
                </p>
                {pub.links.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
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
        <div className="reveal mt-28">
          <SectionTitle title="Education" />
          <ul className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            <li className="border-t border-[hsl(var(--rule-strong))] pt-6">
              <p className="font-medium text-[var(--strong)]">{EDUCATION.school}</p>
              <p className="mt-1 text-sm text-[hsl(var(--line-dim))]">{EDUCATION.degree}</p>
              <p className="mt-1 text-sm text-[hsl(var(--line-faint))]">{EDUCATION.period}</p>
              <ul className="mt-4 space-y-1.5">
                {EDUCATION.activities.map((activity) => (
                  <li key={activity} className="flex items-start gap-2.5 text-sm leading-relaxed text-[hsl(var(--line-dim))]">
                    <ShuttleBullet />
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </li>
            {CERTIFICATIONS.map((cert) => (
              <li key={cert.issuer} className="border-t border-[hsl(var(--rule-strong))] pt-6">
                <div className="flex items-center gap-3">
                  <img
                    src={cert.logo}
                    alt=""
                    width={32}
                    height={32}
                    loading="lazy"
                    decoding="async"
                    className="full-colour h-8 w-8 shrink-0 rounded-md object-cover"
                  />
                  <p className="font-medium text-[var(--strong)]">{cert.issuer}</p>
                </div>
                <ul className="mt-4 space-y-1.5">
                  {cert.courses.map((course) => (
                    <li key={course} className="flex items-start gap-2.5 text-sm leading-relaxed text-[hsl(var(--line-dim))]">
                      <ShuttleBullet />
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Career;
