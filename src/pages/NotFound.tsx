import { Link, useLocation } from "react-router-dom";
import { PageIntro } from "@/components/flight/parts";
import Court from "@/components/flight/Court";
import { SHUTTLE_FACTS } from "@/lib/shuttle";

const LAUNCH_AT_M = 4.6;

/* The same solved flight as on Badminton, hit from further up the court, so
   the physics carries it past the baseline. */
const NotFound = () => {
  const { pathname } = useLocation();

  return (
    <>
      <PageIntro
        eyebrow="404"
        title="Out."
        lede={`Nothing lives at ${pathname}. That one landed past the baseline.`}
      />
      <div className="mx-auto max-w-[76rem] px-5 pb-20 sm:px-8">
        <Court
          launchAt={LAUNCH_AT_M}
          caption={
            <>
              <span>Baseline at 13.40 m</span>
              <span>
                Landed at {(LAUNCH_AT_M + SHUTTLE_FACTS.rangeM).toFixed(2)} m
              </span>
            </>
          }
        />
        <div className="mt-10 flex flex-wrap gap-x-3 gap-y-3">
          <Link
            to="/"
            className="slash-btn slash-btn-primary"
          >
            Back to home
          </Link>
          <Link
            to="/career"
            className="slash-btn"
          >
            Career
          </Link>
        </div>
      </div>
    </>
  );
};

export default NotFound;
