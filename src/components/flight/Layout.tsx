import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import "@/styles/flight.css";
import { SHUTTLE_MOTION } from "@/lib/shuttle";
import { SiteContext, type Site } from "./site";
import Glass from "./Glass";

const NAV = [
  { to: "/career", label: "Career" },
  { to: "/badminton", label: "Badminton" },
  { to: "/contact", label: "Contact" },
] as const;

/* The frame every route shares: the nav pill and the close. The site is
   dark only, after the Slash style, so the theme is fixed here. */
const Layout = ({ base = "", variant = "flight" }: Partial<Site>) => {
  const { pathname } = useLocation();
  const to = (path: string) => `${base}${path}` || "/";
  /* A new route starts at its top, the way a new page would. */
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <SiteContext.Provider value={{ base, variant }}>
    <main
      className={`flight group/flight min-h-screen ${variant === "mono" ? "mono" : ""}`}
      data-theme="dark"
      style={{ "--flight-ease": SHUTTLE_MOTION.ease } as React.CSSProperties}
    >
      {/* A glass pill that floats over the page as it scrolls. */}
      <div className="pointer-events-none sticky top-0 z-30">
        {/* Page text blurs and dims as it scrolls under the nav, fading out
            at the strip's lower edge so there is no hard line. */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[#08080a]/40 backdrop-blur-md [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
        />
        <Glass className="h-16 sm:h-20">
        <div className="site-nav flex items-center gap-4 whitespace-nowrap rounded-full px-5 py-3 sm:gap-7 sm:px-8 sm:py-3.5">
          <Link
            to={to("")}
            className="annot annot-strong transition-colors hover:text-[hsl(var(--plot))]"
          >
            Michael Ji
          </Link>
          <span className="hidden h-4 w-px bg-white/25 sm:block" aria-hidden />
          <nav aria-label="Pages" className="flex items-center gap-4 sm:gap-7">
            {NAV.map(({ to: path, label }) => (
              <NavLink
                key={path}
                to={to(path)}
                className={({ isActive }) =>
                  `annot transition-colors hover:text-[hsl(var(--plot))] ${
                    isActive ? "!text-[hsl(var(--plot))]" : ""
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
        </Glass>
      </div>

      <Outlet />

      {/* ── Close ──────────────────────────────────────────────────────── */}
      {/* The contact page is already this footer, in full. */}
      {pathname !== to("/contact") && (
      <footer className="border-t border-[hsl(var(--rule))]">
        <div className="mx-auto max-w-[76rem] px-5 py-14 sm:px-8">
          <p className="max-w-[48ch] text-2xl leading-[1.3] text-[hsl(var(--line))]">
            Looking for software engineering work at startups and in fintech.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-3 gap-y-3">
            <a
              href="mailto:m2ji@uwaterloo.ca"
              className="slash-btn slash-btn-primary"
            >
              Get in touch
            </a>
            <a
              href="https://linkedin.com/in/michael-jw-ji"
              target="_blank"
              rel="noopener noreferrer"
              className="slash-btn"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
      )}
    </main>
    </SiteContext.Provider>
  );
};

export default Layout;
