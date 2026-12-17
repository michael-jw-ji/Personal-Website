import { useRef } from "react";
import headshot from "@/assets/headshot.jpg";
import { experiences } from "@/data/experiences";
import { COURT_LINES } from "@/lib/court";
import Career from "./Career";
import Badminton from "./Badminton";
import Contact from "./Contact";

/* The headshot is the LCP candidate, so it asks for priority explicitly.
   Lowercase and spread because react-dom 18.3.1 does not know the camelCase
   `fetchPriority` prop and warns. Revisit on React 19. */
const FETCH_PRIORITY_HIGH = { fetchpriority: "high" } as const;

/* The canonical array is chronological, so the current role is the last. */
const current = experiences[experiences.length - 1];

/* Page-load order: nav first (Layout), then the hero top down. */
const at = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/* The centre line of COURT_LINES, where the net stands. */
const NET = "M6.7 0V6.1";

const CourtLines = () => (
  <svg viewBox="-0.6 -0.6 14.6 7.3" className="court-lines full-colour" aria-hidden>
    <defs>
      <linearGradient id="hero-net" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#cc9166" />
        <stop offset="0.5" stopColor="#e2bc84" />
        <stop offset="1" stopColor="#b8913f" />
      </linearGradient>
    </defs>
    <g fill="none" stroke="currentColor" strokeWidth={0.03}>
      {COURT_LINES.filter((d) => d !== NET).map((d) => (
        <path key={d} d={d} />
      ))}
    </g>
    {/* The net, in gold: the one accent in the hero, and the last thing
        to arrive on load. A plain rectangle, because a gradient stroke on
        a zero-width path has no box to span. */}
    <rect x={6.67} y={-0.25} width={0.06} height={6.6} fill="url(#hero-net)" className="court-net" />
  </svg>
);

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const Index = () => {
  /* The court leans a few degrees toward a mouse pointer. */
  const court = useRef<HTMLDivElement>(null);
  const tilt = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !court.current || reducedMotion()) return;
    const box = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - box.left) / box.width - 0.5;
    const ny = (e.clientY - box.top) / box.height - 0.5;
    court.current.style.transform = `perspective(1400px) rotateX(${(-ny * 8).toFixed(2)}deg) rotateY(${(nx * 10).toFixed(2)}deg)`;
  };
  const untilt = () => {
    if (court.current) court.current.style.transform = "";
  };

  return (
  <>
    {/* The hero: one rounded frame, inset from the screen edges. The name
        sits at its bottom left, the photo at its bottom right. */}
    <section className="hero-frame" onPointerMove={tilt} onPointerLeave={untilt}>
      <div ref={court} className="hero-court">
        <CourtLines />
      </div>
      <div className="flex w-full flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <p className="enter hero-place" style={at(120)}>
            Waterloo, Ontario
          </p>
          <h1 className="hero-title">
            <span className="enter inline-block" style={at(200)}>Michael Ji</span>
          </h1>
          {/* Engineering reads first and strongest; the badminton follows
              on its own line, a step quieter. */}
          <p className="enter hero-lede" style={at(320)}>
            <span className="text-[color:var(--strong)]">Software engineer</span>{" "}
            <span className="sm:block">and national-level badminton player</span>
          </p>
          <div className="enter mt-10 flex flex-wrap items-center gap-3" style={at(420)}>
            <a
              href="/Resume%20-%20Michael%20Ji.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="slash-btn slash-btn-primary"
            >
              Resume
            </a>
            <a href="mailto:m2ji@uwaterloo.ca" className="slash-btn">
              Email
            </a>
          </div>
        </div>

        <figure className="enter hero-card" style={at(520)}>
          <img
            src={headshot}
            alt="Michael Ji"
            width={880}
            height={880}
            {...FETCH_PRIORITY_HIGH}
            decoding="sync"
            className="portrait aspect-square w-full object-cover object-[50%_30%]"
          />
          <figcaption className="glass-label absolute bottom-3 left-3 !border-white/15 !bg-black/75 !text-white">
            {current.role}, {current.company}
          </figcaption>
        </figure>
      </div>
    </section>

    <Career />
    <Badminton />
    <Contact />
  </>
  );
};

export default Index;
