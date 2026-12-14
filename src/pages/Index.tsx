import headshot from "@/assets/headshot.jpg";
import { experiences } from "@/data/experiences";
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

/* A badminton court seen from above, in metres (BWF Laws): 13.4 by 6.1, the
   singles sidelines 0.46 in, the long service lines 0.76 in, the short
   service lines 1.98 either side of the net, and the centre lines. */
const CourtLines = () => (
  <svg
    viewBox="-0.6 -0.6 14.6 7.3"
    preserveAspectRatio="xMidYMid meet"
    className="court-lines"
    aria-hidden
  >
    <g fill="none" stroke="currentColor" strokeWidth={0.03}>
      <rect x={0} y={0} width={13.4} height={6.1} />
      <path d="M0 0.46H13.4M0 5.64H13.4M0.76 0V6.1M12.64 0V6.1M4.72 0V6.1M8.68 0V6.1M0 3.05H4.72M8.68 3.05H13.4" />
      <path d="M6.7 0V6.1" strokeWidth={0.05} />
    </g>
  </svg>
);

const Index = () => (
  <>
    {/* The hero: one rounded frame, inset from the screen edges. The name
        sits at its bottom left, the photo at its bottom right. */}
    <section className="hero-frame">
      <CourtLines />
      <div className="relative z-10 flex w-full flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <p className="enter text-sm text-[hsl(var(--line-dim))]" style={at(120)}>
            Waterloo, Ontario
          </p>
          <h1 className="hero-title mt-4">
            <span className="enter inline-block" style={at(200)}>Michael Ji</span>
          </h1>
          <p className="enter mt-6 max-w-[30ch] text-lg sm:max-w-none leading-[1.4] text-[hsl(var(--line-dim))] sm:text-xl" style={at(320)}>
            Software engineer and national-level badminton player
          </p>
          <div className="enter mt-9 flex flex-wrap items-center gap-3" style={at(420)}>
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

export default Index;
