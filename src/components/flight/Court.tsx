import { useRef } from "react";
import { SHUTTLE_FACTS, SHUTTLE_PATH_M } from "@/lib/shuttle";
import { COURT_LINES } from "@/lib/court";
import { useDrawnOnView } from "@/hooks/use-drawn-on-view";

/* BWF Laws of Badminton, in metres. */
const COURT_M = 13.4;
const WIDTH_M = 6.1;
const NET_M = 6.7;
const NET_HEIGHT_M = 1.524;
const POST_HEIGHT_M = 1.55;
/* How high the flight's upright plane reaches; the solved apex is 6.15 m. */
const SKY_M = 7.5;
const GOLD_ID = "court-gold";

const m = (n: number) => `calc(var(--u) * ${n})`;

/**
 * A badminton court in 3D, drawn to scale in metres with CSS transforms: the
 * floor lies flat, the net stands across it, and the solved flight is drawn
 * on an upright plane down the middle of the court, so it reads as a shot
 * travelling through space. The flight draws once when the figure scrolls
 * into view. A mouse turns the court a little.
 */
const Court = ({
  launchAt,
  launchHeight = 0,
  caption,
  flight,
  shot = 0,
}: {
  launchAt: number;
  /** Where the racket meets the shuttle, in metres above the floor. */
  launchHeight?: number;
  caption: React.ReactNode;
  /** A flight to draw instead of the stored one, from solveFlight. */
  flight?: { d: string; range: number };
  /** Bumped on every new shot, so the arc draws itself again. */
  shot?: number;
}) => {
  const { ref, drawn } = useDrawnOnView<HTMLElement>();
  const stage = useRef<HTMLDivElement>(null);
  const landAt = launchAt + (flight?.range ?? SHUTTLE_FACTS.rangeM);

  const orbit = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !stage.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - box.left) / box.width - 0.5;
    /* Six degrees either way: the frame is sized to hold every shot at both ends. */
    stage.current.style.setProperty("--turn", `${(-18 + nx * 12).toFixed(1)}deg`);
  };

  return (
    <figure ref={ref} data-drawn={drawn} className="court3d-fig min-w-0">
      <div
        className="court3d"
        aria-hidden="true"
        onPointerMove={orbit}
        onPointerLeave={() => stage.current?.style.removeProperty("--turn")}
      >
        <div ref={stage} className="court3d-stage" style={{ width: m(COURT_M), height: m(WIDTH_M) }}>
          {/* The floor, from above: lines, and the far court shaded gold,
              where a shot has to land to be in. */}
          {/* overflow visible: a shot that lands out is marked past the baseline. */}
          <svg viewBox={`0 0 ${COURT_M} ${WIDTH_M}`} className="court3d-floor full-colour" overflow="visible">
            <rect width={COURT_M} height={WIDTH_M} className="court3d-surface" />
            <rect x={NET_M} width={COURT_M - NET_M} height={WIDTH_M} fill="#ae9357" opacity={0.12} />
            <g fill="none" stroke="currentColor" strokeWidth={0.04}>
              {COURT_LINES.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
            <g key={`land-${shot}`} className={`flight-land ${shot ? "is-shot" : ""}`} fill="#ae9357" stroke="#ae9357">
              {/* The shot's shadow on the floor, from the racket to the mark. */}
              <path d={`M${launchAt} ${WIDTH_M / 2}H${landAt}`} fill="none" strokeWidth={0.05} strokeDasharray="0.15 0.15" opacity={0.7} />
              <circle cx={landAt} cy={WIDTH_M / 2} r={0.45} fill="none" strokeWidth={0.06} />
              <circle cx={landAt} cy={WIDTH_M / 2} r={0.17} stroke="none" />
            </g>
          </svg>

          {/* The net, standing across the court. */}
          <div className="court3d-across" style={{ left: m(NET_M) }}>
            <div className="court3d-upright court3d-net" style={{ width: m(WIDTH_M), height: m(POST_HEIGHT_M), top: m(-POST_HEIGHT_M) }}>
              {/* The mesh hangs 0.76 m down from the tape. */}
              <span className="court3d-mesh" style={{ top: m(POST_HEIGHT_M - NET_HEIGHT_M), height: m(0.76) }} />
              <span className="court3d-tape" style={{ top: m(POST_HEIGHT_M - NET_HEIGHT_M) }} />
            </div>
          </div>

          {/* The flight, on an upright plane down the centre line. */}
          <div
            className="court3d-upright"
            style={{ left: 0, width: m(COURT_M), height: m(SKY_M), top: m(WIDTH_M / 2 - SKY_M) }}
          >
            <svg viewBox={`0 ${-SKY_M} ${COURT_M} ${SKY_M}`} className="court3d-sky full-colour" overflow="visible">
              <defs>
                <linearGradient id={GOLD_ID} x1="0" x2="1" y1="0" y2="0.25">
                  <stop offset="0" stopColor="#ae9357" />
                  <stop offset="0.4" stopColor="#d9b46a" />
                  <stop offset="0.7" stopColor="#ae9357" />
                  <stop offset="1" stopColor="#8a6a2a" />
                </linearGradient>
              </defs>
              <path
                key={`arc-${shot}`}
                className={`flight-arc ${shot ? "is-shot" : ""}`}
                d={flight?.d ?? SHUTTLE_PATH_M}
                transform={`translate(${launchAt} 0)`}
                pathLength={1}
                fill="none"
                stroke={`url(#${GOLD_ID})`}
                strokeWidth={0.09}
                strokeLinecap="round"
              />
              <circle cx={launchAt} cy={-launchHeight} r={0.12} fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>
      <figcaption className="annot mt-4 flex flex-wrap justify-between gap-x-6 gap-y-1">
        {caption}
      </figcaption>
    </figure>
  );
};

export default Court;
