import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { PageIntro } from "@/components/flight/parts";
import Court from "@/components/flight/Court";
import { SHUTTLE_FACTS, solveFlight } from "@/lib/shuttle";

/* Court geometry in metres from the near baseline (BWF Laws). */
const LAUNCH_AT_M = 4.6;
const NET_M = 6.7;
const BASELINE_M = 13.4;
const NET_HEIGHT_M = 1.524;
/* The racket meets the shuttle about 2 m up, so a flat drive clears the net.
   With these slider ranges no shot can pass under the 0.76 m deep mesh. */
const CONTACT_M = 2;
const POWER = { min: 60, max: 170 };
const ANGLE = { min: -25, max: 80 };

/* A margin in metres, or in millimetres when it is under a centimetre, so a
   shot just out never reads "out by 0.00 m". */
const margin = (m: number) => (m < 0.01 ? `${Math.max(1, Math.round(m * 1000))} mm` : `${m.toFixed(2)} m`);

/* The 404 is a shot that landed out. The visitor can take it again: set the
   power and angle, hit, and the real shuttle physics says where it lands. */
const NotFound = () => {
  const { pathname } = useLocation();
  const [speed, setSpeed] = useState<number>(SHUTTLE_FACTS.launchSpeedKmh);
  const [angle, setAngle] = useState<number>(SHUTTLE_FACTS.launchDeg);
  const [shot, setShot] = useState(0);
  const [hit, setHit] = useState<{ speed: number; angle: number } | null>(null);

  /* Before the first hit the page shows the default shot, which lands out. */
  const flight = useMemo(() => {
    const s = hit ?? { speed: SHUTTLE_FACTS.launchSpeedKmh, angle: SHUTTLE_FACTS.launchDeg };
    return solveFlight(s.speed, s.angle, NET_M - LAUNCH_AT_M, NET_HEIGHT_M, CONTACT_M);
  }, [hit]);
  const landAt = LAUNCH_AT_M + flight.range;
  const verdict = !hit
    ? null
    : flight.range < NET_M - LAUNCH_AT_M
      ? "Short. It landed before the net."
      : flight.hitNet
        ? `Net. It reached the net at ${flight.heightAt.toFixed(2)} m, and the tape is at ${NET_HEIGHT_M} m.`
      : landAt > BASELINE_M
        ? `Out, by ${margin(landAt - BASELINE_M)}.`
        : `In. ${margin(BASELINE_M - landAt)} inside the baseline.`;

  return (
    <>
      <PageIntro
        title="Out."
        lede={`There is no page at ${pathname}. That one landed past the baseline. Want to play it again?`}
      />
      <div className="mx-auto max-w-[76rem] px-5 pb-20 sm:px-8">
        <Court
          launchAt={LAUNCH_AT_M}
          launchHeight={CONTACT_M}
          flight={flight}
          shot={shot}
          caption={
            <>
              <span>Net at {NET_M.toFixed(2)} m, baseline at {BASELINE_M.toFixed(2)} m</span>
              <span>
                {flight?.hitNet ? "Stopped by the net" : `Landed at ${landAt.toFixed(2)} m`}
              </span>
            </>
          }
        />

        <form
          className="frame mt-10 grid gap-6 p-5 sm:grid-cols-[1fr_1fr_auto] sm:items-end sm:p-6"
          onSubmit={(e) => {
            e.preventDefault();
            setHit({ speed, angle });
            setShot((n) => n + 1);
          }}
        >
          <label className="grid gap-2 text-sm text-[hsl(var(--line-dim))]">
            <span className="flex justify-between">
              Power <span className="tabular-nums text-[var(--strong)]">{speed} km/h</span>
            </span>
            <input
              type="range"
              min={POWER.min}
              max={POWER.max}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="shot-range"
            />
          </label>
          <label className="grid gap-2 text-sm text-[hsl(var(--line-dim))]">
            <span className="flex justify-between">
              Angle <span className="tabular-nums text-[var(--strong)]">{angle}°</span>
            </span>
            <input
              type="range"
              min={ANGLE.min}
              max={ANGLE.max}
              value={angle}
              onChange={(e) => setAngle(Number(e.target.value))}
              className="shot-range"
            />
          </label>
          <button type="submit" className="slash-btn slash-btn-primary justify-center">
            Hit it
          </button>
          <p aria-live="polite" className="text-sm text-[var(--strong)] sm:col-span-3">
            {verdict ?? "Land it between the net and the baseline."}
          </p>
        </form>

        <div className="mt-10 flex flex-wrap gap-x-3 gap-y-3">
          <Link to="/" className="slash-btn slash-btn-primary">
            Back to home
          </Link>
          <Link to="/#career" className="slash-btn">
            Career
          </Link>
        </div>
      </div>
    </>
  );
};

export default NotFound;
