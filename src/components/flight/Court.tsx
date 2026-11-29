import { SHUTTLE_FACTS, SHUTTLE_PATH_M } from "@/lib/shuttle";
import { useDrawnOnView } from "@/hooks/use-drawn-on-view";

/* Court line positions along its length, in metres from one baseline: the
   baseline, the doubles long service line, the short service line, the net,
   and the same three mirrored. BWF Laws of Badminton, court dimensions. */
const COURT_M = 13.4;
const LINES_M = [0, 0.76, 4.72, 6.7, 8.68, 12.64, COURT_M];
const NET_M = 6.7;
const POST_HEIGHT_M = 1.55;
/* Where the solved path ends, measured from its own launch point. */
const RANGE_M = SHUTTLE_FACTS.rangeM;
const GILDED_ID = "court-gilded";

/**
 * A badminton court in side elevation, drawn to scale in metres, with the
 * solved shuttle flight over it. The flight draws once when the figure
 * scrolls into view. `launchAt` is the contact point in metres from the near
 * baseline; the landing point follows from the physics, so a launch far
 * enough forward lands out.
 */
const Court = ({
  launchAt,
  caption,
}: {
  launchAt: number;
  caption: React.ReactNode;
}) => {
  const { ref, drawn } = useDrawnOnView<HTMLElement>();
  const landAt = launchAt + RANGE_M;

  return (
    <figure ref={ref} data-drawn={drawn} className="min-w-0">
      <svg
        viewBox="-0.4 -6.6 14.4 7.1"
        className="court h-auto w-full text-[hsl(var(--line))]"
        aria-hidden="true"
      >
        {/* The gilded gradient, kept to the one data line on the page. */}
        <defs>
          <linearGradient id={GILDED_ID} x1="0" x2="1" y1="0" y2="0.25">
            <stop offset="0" stopColor="#ae9357" />
            <stop offset="0.4" stopColor="#fff0cc" />
            <stop offset="0.7" stopColor="#ae9357" />
            <stop offset="1" stopColor="#bd9d4f" />
          </linearGradient>
        </defs>
        {/* Floor, then a tick at every court line, 40 mm wide like the
            real ones. */}
        <line
          x1={-0.4}
          x2={14}
          y1={0}
          y2={0}
          stroke="hsl(var(--rule-strong))"
          strokeWidth={0.02}
        />
        {LINES_M.map((x) => (
          <line
            key={x}
            x1={x}
            x2={x}
            y1={0}
            y2={0.28}
            stroke="currentColor"
            strokeWidth={0.04}
          />
        ))}
        <line
          x1={NET_M}
          x2={NET_M}
          y1={0}
          y2={-POST_HEIGHT_M}
          stroke="currentColor"
          strokeWidth={0.05}
        />
        <path
          className="flight-arc"
          d={SHUTTLE_PATH_M}
          transform={`translate(${launchAt} 0)`}
          pathLength={1}
          fill="none"
          stroke={`url(#${GILDED_ID})`}
          strokeWidth={0.035}
          strokeLinecap="round"
        />
        <circle cx={launchAt} cy={0} r={0.07} fill="currentColor" />
        <circle
          className="flight-land"
          cx={landAt}
          cy={0}
          r={0.1}
          fill="#ae9357"
        />
      </svg>
      <figcaption className="annot mt-4 flex flex-wrap justify-between gap-x-6 gap-y-1">
        {caption}
      </figcaption>
    </figure>
  );
};

export default Court;
