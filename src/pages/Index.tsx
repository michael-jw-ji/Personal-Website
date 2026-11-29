import { Link } from "react-router-dom";
import { SHUTTLE_MOTION } from "@/lib/shuttle";
import { experiences } from "@/data/experiences";
import { PUBLICATIONS } from "@/data/publications";
import { GOLD_COUNT } from "@/data/badminton";
import headshot from "@/assets/headshot.jpg";
import { useSite } from "@/components/flight/site";
import { useDrawnOnView } from "@/hooks/use-drawn-on-view";

/* The headshot is the LCP candidate, so it asks for priority explicitly.
   Spelled lowercase and spread rather than written as the `fetchPriority`
   attribute @types/react declares: react-dom 18.3.1 carries no
   `fetchpriority` entry in `possibleStandardNames`, so the camelCase form
   takes the unknown-prop branch and React logs a warning telling you to use
   lowercase. The types are ahead of this runtime, and the runtime decides
   what reaches the DOM. Spreading skips JSX excess-property checking, so the
   lowercase name survives both. Revisit on React 19, which knows the prop. */
const FETCH_PRIORITY_HIGH = { fetchpriority: "high" } as const;

/* The entrance window. Its shape is the flight's (see SHUTTLE_MOTION); only
   its length is a UI choice, because a literal 2.22s hang time would be
   unusable as an interface. */
const CASCADE_MS = 420;
const enterAt = (i: number) =>
  ({
    "--in-delay": `${Math.round(SHUTTLE_MOTION.stagger[i] * CASCADE_MS)}ms`,
  }) as React.CSSProperties;

/* The canonical array is chronological, so the current role is the last. */
const current = experiences[experiences.length - 1];

/* The two doors off the landing page. Each carries its strongest facts on its
   face, so the overview stays scannable without a click and the routes are
   only for depth. */
const DOORS = [
  {
    to: "/career",
    title: "Career",
    category: "Engineering",
    blurb: "Internships, projects and published research.",
    facts: [
      ["Now", `${current.role}, ${current.company}`],
      ["Roles", `${experiences.length} internships`],
      ["Research", `${PUBLICATIONS.length} NeurIPS 2026 workshop papers`],
    ],
  },
  {
    to: "/extras",
    title: "Extras",
    category: "Badminton",
    blurb: "National-level badminton, and what I do outside of work.",
    facts: [
      ["Team", "Junior National Team, Canada"],
      ["World", "BWF World Junior Championships"],
      ["Titles", `${GOLD_COUNT}x National Circuit Champion`],
    ],
  },
] as const;

const Index = () => {
  const { ref, drawn } = useDrawnOnView<HTMLDivElement>();
  const { to } = useSite();

  return (
    <div data-drawn={drawn}>
      {/* ── First viewport: text left, the picture right ─────────────── */}
      <section className="mx-auto max-w-[76rem] px-5 pb-24 pt-14 sm:px-8 sm:pt-24 lg:pb-40">
        <div
          ref={ref}
          className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-[1fr_minmax(0,26rem)]"
        >
          <div className="min-w-0">
            <p className="slash-eyebrow annot-in" style={enterAt(0)}>
              Waterloo, Ontario
            </p>
            <h1 className="slash-display annot-in mt-5" style={enterAt(1)}>
              Michael&nbsp;Ji
            </h1>
            <p
              className="annot-in mt-6 max-w-[34ch] text-lg leading-[1.38] tracking-[-0.02em] text-[hsl(var(--line-dim))] sm:text-xl"
              style={enterAt(2)}
            >
              Software engineer and national-level badminton player
            </p>

            <div
              className="annot-in mt-9 flex flex-wrap items-center gap-3"
              style={enterAt(3)}
            >
              <a
                href="/Resume%20-%20Michael%20Ji.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="slash-btn slash-btn-primary"
              >
                Resume ↗
              </a>
              <a href="mailto:michael.jw.ji@gmail.com" className="slash-btn">
                Email
              </a>
              <a
                href="https://github.com/michael-jw-ji"
                target="_blank"
                rel="noopener noreferrer"
                className="slash-link ml-3"
              >
                GitHub ↗
              </a>
            </div>
          </div>

          {/* The picture card: photo edge to edge, then the facts as a
              hairline table, the way Slash sets its data rows. Where he is,
              what he studies, and the sport third. */}
          <figure
            className="slash-card annot-in min-w-0 overflow-hidden"
            style={enterAt(4)}
          >
            <img
              src={headshot}
              alt="Michael Ji"
              width={880}
              height={880}
              {...FETCH_PRIORITY_HIGH}
              decoding="sync"
              className="portrait aspect-[5/4] w-full object-cover object-[50%_30%]"
            />
            <dl className="px-6 pb-3 pt-2">
              {[
                ["Now", "Software Engineer Intern", "Communitech"],
                ["Studying", "Computing and Financial Management", "University of Waterloo"],
                ["Competing", "National-Level Competitor", "Badminton Canada"],
              ].map(([k, v, src]) => (
                <div
                  key={k}
                  className="grid grid-cols-[5.5rem_1fr] gap-x-4 border-b border-[hsl(var(--rule))] py-3 text-sm last:border-b-0"
                >
                  <dt className="text-[hsl(var(--line-dim))]">{k}</dt>
                  <dd className="min-w-0">
                    <span className="text-[hsl(var(--line))]">{v}</span>
                    <span className="mt-0.5 block text-[0.8125rem] text-[hsl(var(--line-faint))]">
                      {src}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </figure>
        </div>
      </section>

      {/* ── The two doors ──────────────────────────────────────────────── */}
      <section className="mx-auto max-w-[76rem] px-5 pb-24 sm:px-8 lg:pb-40">
        <div className="grid gap-4 md:grid-cols-2">
          {DOORS.map((door) => (
            <Link
              key={door.to}
              to={to(door.to)}
              className="slash-card group block p-6 sm:p-8"
            >
              <p className="slash-eyebrow slash-copper">{door.category}</p>
              <div className="mt-4 flex items-baseline justify-between gap-6">
                <h2>{door.title}</h2>
                <span
                  className="text-lg text-[hsl(var(--line-faint))] transition-[color,transform] duration-200 ease-out group-hover:translate-x-1 group-hover:text-white motion-reduce:transition-none"
                  aria-hidden
                >
                  →
                </span>
              </div>
              <p className="mt-3 max-w-[46ch] text-base leading-[1.5] text-[hsl(var(--line-dim))]">
                {door.blurb}
              </p>
              <dl className="mt-6">
                {door.facts.map(([k, v]) => (
                  <div
                    key={k}
                    className="grid grid-cols-[5.5rem_1fr] gap-x-4 border-t border-[hsl(var(--rule))] py-3 text-sm"
                  >
                    <dt className="text-[hsl(var(--line-dim))]">{k}</dt>
                    <dd className="min-w-0 text-[hsl(var(--line))]">{v}</dd>
                  </div>
                ))}
              </dl>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Index;
