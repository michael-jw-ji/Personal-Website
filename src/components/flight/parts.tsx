import shuttlecock from "@/assets/shuttlecock.png";
import { useSite } from "./site";

/**
 * The supplied shuttlecock illustration, cut out of its background by
 * scripts/cutout-shuttlecock.py and committed as src/assets/shuttlecock.png.
 * Sized in em so it tracks the text it sits beside.
 */
export const ShuttleBullet = () => (
  <img
    src={shuttlecock}
    alt=""
    aria-hidden="true"
    width={235}
    height={320}
    loading="lazy"
    decoding="async"
    className="mt-[0.26em] h-[1em] w-auto shrink-0 select-none"
  />
);

/** A numbered section heading, with an annotation on the right. */
export const SectionTitle = ({
  title,
  aside,
  as: Tag = "h2",
}: {
  title: string;
  aside?: React.ReactNode;
  as?: "h1" | "h2";
}) => {
  const { variant } = useSite();
  return (
  <div className="mb-10 flex items-baseline justify-between gap-6">
    {/* The mono skin numbers its sections; the number is a CSS counter, so
        reordering sections never leaves a stale figure behind. */}
    {variant === "mono" && <span className="annot section-no" aria-hidden />}
    <Tag className="mr-auto text-[hsl(var(--line))]">
      {title}
    </Tag>
    {aside}
  </div>
  );
};

/** The top of a secondary page: what it is, in one line, under the name. */
export const PageIntro = ({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede: string;
}) => (
  <section className="mx-auto max-w-[76rem] px-5 pb-12 pt-12 sm:px-8 sm:pt-16">
    <p className="annot flex items-baseline gap-2">
      <span className="datum shrink-0" aria-hidden />
      {eyebrow}
    </p>
    <h1 className="mt-4">
      {title}
    </h1>
    <p className="mt-5 max-w-[58ch] text-lg leading-[1.5] text-[hsl(var(--line-dim))]">
      {lede}
    </p>
  </section>
);
