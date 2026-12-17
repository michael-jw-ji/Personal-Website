import { useEffect, useLayoutEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import "@/styles/flight.css";
import { SHUTTLE_MOTION } from "@/lib/shuttle";
import { SiteContext, type Site } from "./site";
import { GitHubIcon } from "./parts";

const EMAIL = "m2ji@uwaterloo.ca";
const RESUME = "/Resume%20-%20Michael%20Ji.pdf";

/* The sections of the one page, in scroll order. */
const NAV = [
  { id: "career", label: "Career" },
  { id: "badminton", label: "Badminton" },
  { id: "contact", label: "Contact" },
] as const;

const CONTACTS = [
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { label: "LinkedIn", value: "michael-jw-ji", href: "https://linkedin.com/in/michael-jw-ji" },
  { label: "GitHub", value: "michael-jw-ji", href: "https://github.com/michael-jw-ji" },
  { label: "Resume", value: "PDF", href: RESUME },
] as const;

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
);

/* The frame every route shares: the nav tab and the footer.
   The site is one page; /career, /badminton and /contact land on their
   section of it. */
const Layout = ({ base = "", variant = "flight" }: Partial<Site>) => {
  const { pathname, hash } = useLocation();
  const to = (path: string) => `${base}${path}` || "/";
  const [active, setActive] = useState<string | null>(null);
  const [hover, setHover] = useState<{ x: number; w: number; on: boolean; jump: boolean }>(
    { x: 0, w: 0, on: false, jump: true },
  );

  /* Land on the section the address names (#career, or the old /career
     route), otherwise at the top of the page. */
  useLayoutEffect(() => {
    const id = hash.slice(1) || pathname.slice(base.length + 1);
    const el = id ? document.getElementById(id) : null;
    if (el) el.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash, base]);

  /* The section in view lights its link. None on the hero. */
  useEffect(() => {
    const els = NAV.map(({ id }) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const update = () => {
      const hit = els.filter((el) => el.getBoundingClientRect().top <= window.innerHeight * 0.4).pop();
      setActive(hit?.id ?? null);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);

  const glide = (e: React.MouseEvent<HTMLElement>) => {
    // A tap fires mouseenter too; only a real pointer that hovers gets the pill.
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = e.currentTarget;
    setHover((h) => ({ x: el.offsetLeft, w: el.offsetWidth, on: true, jump: !h.on }));
  };

  return (
    <SiteContext.Provider value={{ base, variant }}>
    <div
      className={`flight group/flight min-h-svh ${variant === "mono" ? "mono" : ""}`}
      data-theme="light"
      style={{ "--flight-ease": SHUTTLE_MOTION.ease } as React.CSSProperties}
    >
      {/* Nav tab, top right. One shared pill glides behind the links on
          hover; the section in view turns white with a dot under it. */}
      <a href="#content" className="skip-link">Skip to content</a>
      <nav aria-label="Sections" className="nav-tab enter" style={{ "--d": "60ms" } as React.CSSProperties}>
        <div
          className="relative flex items-center"
          onMouseLeave={() => setHover((h) => ({ ...h, on: false }))}
        >
          <span
            aria-hidden
            className={`nav-hover ${hover.on ? "opacity-100" : "opacity-0"} ${hover.jump ? "nav-hover-jump" : ""}`}
            style={{ transform: `translateX(${hover.x}px)`, width: hover.w }}
          />
          {NAV.map(({ id, label }) => (
            <Link
              key={id}
              to={`${to("/")}#${id}`}
              onMouseEnter={glide}
              onClick={() => document.getElementById(id)?.scrollIntoView()}
              aria-current={active === id ? "true" : undefined}
              className={`nav-link ${active === id ? "is-active" : ""}`}
            >
              {label}
            </Link>
          ))}
        </div>
      </nav>

      <main id="content" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>

      {/* Footer: near black, a copper hairline along its top. A line and
          the social buttons on the left; every address, each under
          its label, on the right. */}
      <footer className="site-footer">
        <div className="mx-auto grid max-w-[76rem] gap-12 px-5 pb-10 pt-16 sm:px-8 md:grid-cols-[1fr_auto]">
          <div>
            <p className="max-w-[34ch] text-[hsl(var(--line-dim))]">
              Software engineer and national-level badminton player, studying at the University of Waterloo.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="https://linkedin.com/in/michael-jw-ji" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="social-btn">
                <LinkedInIcon />
              </a>
              <a href="https://github.com/michael-jw-ji" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="social-btn">
                <GitHubIcon />
              </a>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-x-14 gap-y-7">
            {CONTACTS.map(({ label, value, href }) => (
              <div key={label}>
                <dt className="text-xs text-[hsl(var(--line-faint))]">{label}</dt>
                <dd className="mt-1.5">
                  <a
                    href={href}
                    {...(!href.startsWith("mailto:") && { target: "_blank", rel: "noopener noreferrer" })}
                    className="draw-underline text-sm text-[hsl(var(--line))]"
                  >
                    {value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mx-auto flex max-w-[76rem] items-center justify-between gap-6 border-t border-[hsl(var(--rule))] px-5 py-6 text-xs text-[hsl(var(--line-faint))] sm:px-8">
          <span>© {new Date().getFullYear()} Michael Ji</span>
          <button type="button" onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
              })
            } className="transition-colors hover:text-[var(--strong)]">
            Back to top
          </button>
        </div>
      </footer>
    </div>
    </SiteContext.Provider>
  );
};

export default Layout;
