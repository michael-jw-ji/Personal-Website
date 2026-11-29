import { PageIntro } from "@/components/flight/parts";

const EMAIL = "michael.jw.ji@gmail.com";

/** Every way to reach me, one row each. Only real, public addresses. */
const CHANNELS = [
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/michael-jw-ji",
    href: "https://linkedin.com/in/michael-jw-ji",
  },
  {
    label: "GitHub",
    value: "github.com/michael-jw-ji",
    href: "https://github.com/michael-jw-ji",
  },
  {
    label: "Resume",
    value: "Resume - Michael Ji.pdf",
    href: "/Resume%20-%20Michael%20Ji.pdf",
  },
] as const;

const Contact = () => (
  <>
    <PageIntro
      eyebrow="Contact"
      title="Get in touch"
      lede="Looking for software engineering work at startups and in fintech. Email is the fastest way to reach me."
    />

    <div className="mx-auto max-w-[76rem] px-5 pb-20 sm:px-8">
      <ul className="border-b border-[hsl(var(--rule))]">
        {CHANNELS.map(({ label, value, href }) => {
          const external = !href.startsWith("mailto:");
          return (
            <li key={label} className="border-t border-[hsl(var(--rule))]">
              <a
                href={href}
                {...(external && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                className="group grid items-baseline gap-x-8 gap-y-1 py-6 md:grid-cols-[18rem_1fr_auto]"
              >
                <span className="annot">{label}</span>
                <span className="break-all text-lg text-[hsl(var(--line))] transition-colors duration-150 group-hover:text-white">
                  {value}
                </span>
                <span
                  aria-hidden
                  className="hidden text-[hsl(var(--line-dim))] transition-colors duration-150 group-hover:text-white md:inline"
                >
                  {external ? "↗" : "→"}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  </>
);

export default Contact;
