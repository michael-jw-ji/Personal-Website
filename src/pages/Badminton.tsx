import { useState } from "react";
import {
  EVENTS,
  HONOURS,
  MATCHES,
  MEDALS,
  METALS,
  RECORD_YEARS,
  titlesIn,
} from "@/data/badminton";
import { PageIntro, SectionTitle } from "@/components/flight/parts";
import shuttlecock from "@/assets/shuttlecock.png";

/** Canadian flag, the same height as the other marks in this list. */
const CanadaFlag = () => (
  <svg
    viewBox="0 0 640 480"
    className="h-10 w-auto"
    role="img"
    aria-label="Canada"
  >
    <path fill="#fff" d="M150.1 0h339.7v480H150z" />
    <path
      fill="#d52b1e"
      d="M-19.7 0h169.8v480H-19.7zm509.5 0h169.8v480H489.9zM201 232l-13.3 4.4 61.4 54c4.7 13.7-1.6 17.8-5.6 25l66.6-8.4-1.6 67 13.9-.3-3.1-66.6 66.7 8c-4.1-8.7-7.8-13.3-4-27.2l61.3-51-10.7-4c-8.8-6.8 3.8-32.6 5.6-48.9 0 0-35.7 12.3-38 5.8l-9.2-17.5-32.6 35.8c-3.5.9-5-.5-5.9-3.5l15-74.8-23.8 13.4q-3.2 1.3-5.2-2.2l-23-46-23.6 47.8q-2.8 2.5-5 .7L264 130.8l13.7 74.1c-1.1 3-3.7 3.8-6.7 2.2l-31.2-35.3c-4 6.5-6.8 17.1-12.2 19.5s-23.5-4.5-35.6-7c4.2 14.8 17 39.6 9 47.7"
    />
  </svg>
);

/** A sharp cover image until play is pressed, then the real player. YouTube's
    own embed shows a 480x360 cover, which blurs at this size. */
const MatchVideo = ({ id, title }: { id: string; title: string }) => {
  const [playing, setPlaying] = useState(false);
  if (playing)
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
        title={title}
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
        className="h-full w-full"
      />
    );
  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play ${title}`}
      className="group relative block h-full w-full"
    >
      <img
        src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`}
        alt=""
        loading="lazy"
        decoding="async"
        width={1280}
        height={720}
        className="full-colour h-full w-full object-cover"
        onLoad={(e) => {
          // Not every video has a full-size cover: YouTube then answers with a
          // 120px gray placeholder, so fall back to the standard cover.
          const img = e.currentTarget;
          if (img.naturalWidth < 200 && !img.src.includes("hqdefault"))
            img.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
        }}
      />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-black/60 ring-1 ring-white/40 backdrop-blur-sm transition-colors duration-150 group-hover:bg-white group-focus-visible:bg-white">
          <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6 fill-white transition-colors duration-150 group-hover:fill-black group-focus-visible:fill-black" aria-hidden>
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </span>
    </button>
  );
};

/** Every src/assets/badminton_photo_N.jpg, in number order. Drop in a new
    file to add a photo. */
const PHOTOS = Object.entries(
  import.meta.glob<string>("@/assets/badminton_photo_*.jpg", {
    eager: true,
    import: "default",
  }),
)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, src]) => src);

const yearColumns = {
  gridTemplateColumns: `repeat(${RECORD_YEARS.length}, minmax(0, 1fr))`,
};

const yearTotal = (metal: (typeof METALS)[number], year: number) =>
  EVENTS.reduce((sum, event) => sum + titlesIn(metal, event, year), 0);

/** One dot per national circuit title: event by row, year by column. Read
    straight from MEDALS, so it can never disagree with the full list. */
const RecordChart = () => (
  <figure className="mt-14">
    <div className="flex flex-wrap items-baseline justify-between gap-4">
      <p className="annot annot-strong">Titles by year</p>
      <p className="annot flex items-center gap-4" aria-hidden>
        <span className="flex items-center gap-1.5">
          <span className="medal medal-gold" />
          Gold
        </span>
        <span className="flex items-center gap-1.5">
          <span className="medal medal-silver" />
          Silver
        </span>
      </p>
    </div>
    <div
      role="img"
      aria-label={`National circuit titles by year. ${RECORD_YEARS.map(
        (year) =>
          `${year}: ${yearTotal("Gold", year)} gold, ${yearTotal("Silver", year)} silver`,
      ).join("; ")}.`}
      className="mt-4"
    >
      {EVENTS.map((event) => (
        <div
          key={event}
          className="grid gap-y-2 border-t border-[hsl(var(--rule))] py-3 md:grid-cols-[10rem_1fr] md:items-center"
        >
          <p className="text-sm text-[hsl(var(--line))]">{event}</p>
          <div className="grid gap-1" style={yearColumns}>
            {RECORD_YEARS.map((year) => (
              <div
                key={year}
                className="flex min-h-[7px] flex-wrap content-start gap-[3px]"
              >
                {METALS.flatMap((metal) =>
                  Array.from({ length: titlesIn(metal, event, year) }, (_, i) => (
                    <span
                      key={`${metal}-${i}`}
                      className={`medal medal-${metal.toLowerCase()}`}
                    />
                  )),
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
      <div className="grid border-t border-[hsl(var(--rule-strong))] pt-2 md:grid-cols-[10rem_1fr]">
        <span className="hidden md:block" />
        <div className="grid gap-1" style={yearColumns}>
          {RECORD_YEARS.map((year) => (
            <span
              key={year}
              className="num text-[0.65rem] text-[hsl(var(--line-faint))]"
            >
              <span className="sm:hidden">'{String(year).slice(2)}</span>
              <span className="hidden sm:inline">{year}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  </figure>
);

const Badminton = () => {
  const [resultsOpen, setResultsOpen] = useState(false);

  return (
    <>
      <PageIntro
        eyebrow="Badminton"
        title="On the court"
        lede="I have competed in badminton at the national level since 2018, representing Canada on the junior national team and at world and continental championships."
      />

      {/* ── Competition record ─────────────────────────────────────────── */}
      <section className="border-t border-[hsl(var(--rule))]">
        <div className="mx-auto max-w-[76rem] px-5 py-16 sm:px-8">
          <SectionTitle
            title="Competition Record"
            aside={
              <span className="annot hidden sm:inline">
                Badminton Canada · BWF · Pan Am
              </span>
            }
          />
          <ul className="honours space-y-px">
            {HONOURS.map((h) => (
              <li
                key={h.label}
                className={`grid gap-x-8 gap-y-2 border-t border-[hsl(var(--rule))] py-6 md:grid-cols-[18rem_1fr] ${
                  "results" in h ? "items-start" : "items-center"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-14 shrink-0 items-center">
                    {"logo" in h ? (
                      "logoOnDark" in h ? (
                        <>
                          <img
                            src={h.logo}
                            alt={h.alt}
                            width={40}
                            height={40}
                            loading="lazy"
                            decoding="async"
                            className="h-10 w-auto max-w-full object-contain object-left group-data-[theme=dark]/flight:hidden"
                          />
                          <img
                            src={h.logoOnDark}
                            alt={h.alt}
                            width={40}
                            height={40}
                            loading="lazy"
                            decoding="async"
                            className="hidden h-10 w-auto max-w-full object-contain object-left group-data-[theme=dark]/flight:block"
                          />
                        </>
                      ) : (
                        <img
                          src={h.logo}
                          alt={h.alt}
                          width={48}
                          height={40}
                          loading="lazy"
                          decoding="async"
                          className="h-10 w-auto max-w-full object-contain object-left"
                        />
                      )
                    ) : (
                      <CanadaFlag />
                    )}
                  </span>
                  <span className="num text-xs leading-none slash-copper">
                    {h.year}
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-medium leading-snug text-[hsl(var(--line))]">
                      {h.label}
                    </p>
                    {"results" in h && (
                      <button
                        type="button"
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center"
                        aria-expanded={resultsOpen}
                        aria-controls="champion-results"
                        aria-label={
                          resultsOpen ? "Hide results" : "Show results"
                        }
                        onClick={() => setResultsOpen((open) => !open)}
                      >
                        <img
                          src={shuttlecock}
                          alt=""
                          width={235}
                          height={320}
                          className={`h-5 w-5 object-contain transition-transform duration-200 ease-out motion-reduce:transition-none ${
                            resultsOpen ? "rotate-180" : "rotate-90"
                          }`}
                        />
                      </button>
                    )}
                  </div>
                  {(h.detail || "profile" in h) && (
                    <p className="mt-1 text-sm text-[hsl(var(--line-dim))]">
                      {h.detail}
                      {"profile" in h && (
                        <>
                          {h.detail && " · "}
                          <a
                            href={h.profile}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline decoration-[hsl(var(--rule-strong))] underline-offset-4 transition-colors duration-150 hover:text-white hover:decoration-white"
                          >
                            Profile ↗
                          </a>
                        </>
                      )}
                    </p>
                  )}
                  {"results" in h && resultsOpen && (
                    <div id="champion-results" className="mt-5 space-y-8">
                      {(Object.keys(MEDALS) as (keyof typeof MEDALS)[]).map(
                        (metal) => (
                          <div key={metal}>
                            <p
                              className={`annot ${
                                metal === "Gold"
                                  ? "text-[hsl(var(--plot))]"
                                  : ""
                              }`}
                            >
                              {metal}
                            </p>
                            <div className="mt-3 grid gap-x-8 gap-y-5 md:grid-cols-3">
                              {(
                                Object.entries(MEDALS[metal]) as [
                                  string,
                                  readonly string[],
                                ][]
                              ).map(([event, titles]) => (
                                <div key={event} className="min-w-0">
                                  <p className="text-sm font-medium text-[hsl(var(--line))]">
                                    {event}
                                  </p>
                                  <ul className="mt-1.5 space-y-1">
                                    {titles.map((title) => (
                                      <li
                                        key={title}
                                        className="flex items-start gap-1.5 text-sm leading-relaxed text-[hsl(var(--line-dim))]"
                                      >
                                        <img
                                          src={shuttlecock}
                                          alt=""
                                          aria-hidden="true"
                                          width={235}
                                          height={320}
                                          className="mt-[0.28em] h-[0.7em] w-auto shrink-0 select-none"
                                        />
                                        <span>{title}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </div>
                        ),
                      )}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <RecordChart />

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {PHOTOS.map((src) => (
              <img
                key={src}
                src={src}
                alt="Michael Ji jumping for an overhead shot in a badminton match"
                loading="lazy"
                decoding="async"
                width={1920}
                height={1280}
                className="full-colour aspect-[3/2] w-full rounded-[10px] border border-[hsl(var(--rule))] object-cover"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Matches ───────────────────────────────────────────────────── */}
      {(MATCHES.length > 0 || import.meta.env.DEV) && (
        <section className="border-t border-[hsl(var(--rule))]">
          <div className="mx-auto max-w-[76rem] px-5 py-16 sm:px-8">
            <SectionTitle title="Matches" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {MATCHES.map((m) => (
                <figure key={m.youtubeId}>
                  <div className="aspect-video overflow-hidden rounded-[10px] border border-[hsl(var(--rule))] bg-[var(--card)]">
                    <MatchVideo
                      id={m.youtubeId}
                      title={[m.title, m.event, m.year].filter(Boolean).join(", ")}
                    />
                  </div>
                  <figcaption className="mt-3">
                    <p className="font-medium text-[hsl(var(--line))]">
                      {m.title}
                    </p>
                    {(m.event || m.year) && (
                      <p className="mt-1 text-sm text-[hsl(var(--line-dim))]">
                        {m.event}{" "}
                        {m.year && <span className="slash-copper">{m.year}</span>}
                      </p>
                    )}
                  </figcaption>
                </figure>
              ))}
              {/* Placeholders in dev only, until MATCHES has entries. */}
              {MATCHES.length === 0 &&
                [1, 2].map((n) => (
                  <div key={n} className="plate aspect-video">
                    <div className="absolute inset-0 flex items-center justify-center p-4 text-center">
                      <span className="annot">
                        Match video {n}: add to MATCHES in src/data/badminton.ts
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default Badminton;
