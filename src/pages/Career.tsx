import { experiences } from "@/data/experiences";
import { featuredProjects, moreProjects } from "@/data/projects";
import { PUBLICATIONS, SELF } from "@/data/publications";
import { CERTIFICATIONS, EDUCATION } from "@/data/education";
import { PageIntro, SectionTitle, ShuttleBullet } from "@/components/flight/parts";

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

/* Most recent first. The canonical array is chronological so ranks and
   ordering stay stable for the other theme; this surface reverses it,
   because the role a recruiter weighs most is the current one. */
const timeline = [...experiences].reverse();

const Career = () => {
  return (
    <>
      <PageIntro
        eyebrow="Career"
        title="Engineering, projects and research"
        lede={`${spell(experiences.length, true)} internships across AI, data and infrastructure, the projects I build on my own time, and ${spell(PUBLICATIONS.length)} NeurIPS 2026 workshop papers.`}
      />

      {/* ── Education ──────────────────────────────────────────────────── */}
      <section className="border-t border-[hsl(var(--rule))]">
        <div className="mx-auto max-w-[76rem] px-5 py-16 sm:px-8">
          <SectionTitle title="Education" />

          <div className="grid gap-x-8 gap-y-3 border-t border-[hsl(var(--rule))] py-7 md:grid-cols-[13rem_1fr]">
            <div className="flex items-start gap-3">
              <span className="datum mt-1.5 shrink-0" aria-hidden />
              <div className="min-w-0">
                <p className="font-medium leading-snug text-[hsl(var(--line))]">
                  {EDUCATION.school}
                </p>
                <p className="num mt-1 text-xs text-[hsl(var(--line-faint))]">
                  {EDUCATION.period}
                </p>
              </div>
            </div>

            <div className="min-w-0">
              <p className="text-sm font-medium text-[hsl(var(--plot))]">
                {EDUCATION.degree}
              </p>
              <p className="annot mt-5">Activities</p>
              <ul className="mt-2 space-y-2">
                {EDUCATION.activities.map((activity) => (
                  <li
                    key={activity}
                    className="flex items-start gap-2.5 text-[0.9375rem] leading-relaxed text-[hsl(var(--line-dim))]"
                  >
                    <ShuttleBullet />
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Experience ─────────────────────────────────────────────────── */}
      <section className="border-t border-[hsl(var(--rule))]">
        <div className="mx-auto max-w-[76rem] px-5 py-16 sm:px-8">
          <SectionTitle
            title="Experience"
            aside={<span className="annot">{timeline.length} roles</span>}
          />

          <ol className="space-y-px">
            {timeline.map((exp) => (
              <li
                key={exp.id}
                className="group grid gap-x-8 gap-y-3 border-t border-[hsl(var(--rule))] py-7 md:grid-cols-[13rem_1fr]"
              >
                <div className="flex items-start gap-3">
                  <span className="datum mt-1.5 shrink-0" aria-hidden />
                  <div className="min-w-0">
                    <p className="font-medium leading-snug text-[hsl(var(--line))]">
                      {exp.company}
                    </p>
                    <p className="num mt-1 text-xs text-[hsl(var(--line-faint))]">
                      {exp.periodShort}
                    </p>
                    <img
                      src={exp.logo}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="full-colour mt-5 h-auto max-h-40 w-full max-w-[12rem] object-contain object-left"
                    />
                  </div>
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-medium text-[hsl(var(--plot))]">
                    {exp.role}
                  </p>
                  <ul className="mt-3 space-y-2">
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
                  <div className="annot-list mt-4 flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
                    {exp.skills.map((s) => (
                      <span key={s} className="annot">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Projects ───────────────────────────────────────────────────── */}
      <section className="border-t border-[hsl(var(--rule))]">
        <div className="mx-auto max-w-[76rem] px-5 py-16 sm:px-8">
          <SectionTitle
            title="Projects"
            aside={
              <a
                href="https://github.com/michael-jw-ji"
                target="_blank"
                rel="noopener noreferrer"
                className="annot transition-colors hover:text-[hsl(var(--plot))]"
              >
                All repositories ↗
              </a>
            }
          />

          <ul className="grid gap-x-12 gap-y-px md:grid-cols-2">
            {allProjects.map((p) => (
              <li
                key={p.id}
                className="border-t border-[hsl(var(--rule))] py-6"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-medium text-[hsl(var(--line))]">
                    {p.title}
                  </h3>
                  {p.github && p.github !== "#" ? (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="annot inline-flex shrink-0 items-center gap-1.5 transition-colors hover:text-[hsl(var(--plot))]"
                    >
                      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-current" aria-hidden>
                        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                      </svg>
                      GitHub
                    </a>
                  ) : (
                    <span className="annot shrink-0">Private</span>
                  )}
                </div>
                <div className="annot-list mt-2 flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
                  {p.tech.slice(0, 6).map((t) => (
                    <span key={t} className="annot">
                      {t}
                    </span>
                  ))}
                </div>
                <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-[hsl(var(--line-dim))]">
                  {p.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Publications ───────────────────────────────────────────────── */}
      <section className="border-t border-[hsl(var(--rule))]">
        <div className="mx-auto max-w-[76rem] px-5 py-16 sm:px-8">
          <SectionTitle
            title="Publications"
            aside={
              <span className="annot">{PUBLICATIONS.length} papers</span>
            }
          />

          <ol className="space-y-px">
            {PUBLICATIONS.map((pub) => (
              <li
                key={pub.title}
                className="grid gap-x-8 gap-y-3 border-t border-[hsl(var(--rule))] py-7 md:grid-cols-[13rem_1fr]"
              >
                <div className="flex items-start gap-3">
                  <span className="datum mt-1.5 shrink-0" aria-hidden />
                  <div className="min-w-0">
                    <p className="num text-xs text-[hsl(var(--line-faint))]">
                      {pub.year}
                    </p>
                    <p className="mt-1 text-sm leading-snug slash-copper">
                      {pub.venueShort}
                    </p>
                  </div>
                </div>

                <div className="min-w-0">
                  <h3 className="max-w-[60ch] text-lg font-medium leading-snug text-[hsl(var(--line))]">
                    {pub.title}
                  </h3>

                  {/* The byline, in submission order. Michael takes the line
                      colour and a weight step so his position is findable at
                      a glance without the order being altered to flatter it.
                      Commas are rendered between names rather than joined
                      into one string, so the emphasis can sit on the name
                      alone. */}
                  <p className="mt-2 max-w-[72ch] text-sm leading-relaxed text-[hsl(var(--line-faint))]">
                    {pub.authors.map((name, n) => (
                      <span key={name}>
                        {n > 0 && ", "}
                        <span
                          className={
                            name === SELF
                              ? "font-medium text-[hsl(var(--line))]"
                              : undefined
                          }
                        >
                          {name}
                        </span>
                      </span>
                    ))}
                  </p>

                  <p className="mt-1.5 max-w-[72ch] text-sm leading-relaxed text-[hsl(var(--line-dim))]">
                    {pub.venue}, NeurIPS {pub.year}
                  </p>

                  {pub.links.length > 0 && (
                    <div className="annot-list mt-3 flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
                      {pub.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="annot transition-colors hover:text-[hsl(var(--plot))]"
                        >
                          {link.label} ↗
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Certifications ─────────────────────────────────────────────── */}
      <section className="border-t border-[hsl(var(--rule))]">
        <div className="mx-auto max-w-[76rem] px-5 py-16 sm:px-8">
          <SectionTitle title="Certifications" />

          <ul className="space-y-px">
            {CERTIFICATIONS.map((cert) => (
              <li
                key={cert.issuer}
                className="grid gap-x-8 gap-y-3 border-t border-[hsl(var(--rule))] py-7 md:grid-cols-[13rem_1fr]"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={cert.logo}
                    alt=""
                    width={40}
                    height={40}
                    loading="lazy"
                    decoding="async"
                    className="full-colour h-10 w-10 shrink-0 border border-[hsl(var(--rule))] object-cover"
                  />
                  <p className="font-medium leading-snug text-[hsl(var(--line))]">
                    {cert.issuer}
                  </p>
                </div>
                <ul className="min-w-0 space-y-2">
                  {cert.courses.map((course) => (
                    <li
                      key={course}
                      className="flex items-start gap-2.5 text-[0.9375rem] leading-relaxed text-[hsl(var(--line-dim))]"
                    >
                      <span className="datum mt-1.5 shrink-0" aria-hidden />
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

    </>
  );
};

export default Career;
