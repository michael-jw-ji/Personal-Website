import { useEffect, useRef, useState } from "react";
import { CIRCUIT, MATCHES, PHOTOS, SEASONS, type MedalEvent } from "@/data/badminton";

const SHORT: Record<MedalEvent, string> = {
  "Men's Singles": "Singles",
  "Men's Doubles": "Doubles",
  "Mixed Doubles": "Mixed",
};
const MONTH = new Intl.DateTimeFormat("en-CA", { month: "short", year: "numeric", timeZone: "UTC" });
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/** One season's medals grouped by tournament, in date order. */
const tournamentsOf = (medals: (typeof SEASONS)[number]["medals"]) => {
  const byName = new Map<string, typeof medals>();
  for (const m of medals) byName.set(m.tournament, [...(byName.get(m.tournament) ?? []), m]);
  return [...byName.entries()];
};

/** A word drawn as a field of dots in the copper-to-gold gradient. The real
    text stays underneath, transparent, for layout, selection and screen
    readers; the canvas only paints over it. */
const DotWord = ({ children }: { children: string }) => {
  const word = useRef<HTMLSpanElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const span = word.current;
    const cv = canvas.current;
    if (!span || !cv) return;
    const draw = () => {
      const { width, height } = span.getBoundingClientRect();
      if (!width) return;
      const dpr = window.devicePixelRatio || 1;
      const w = Math.ceil(width * dpr);
      const h = Math.ceil(height * dpr);
      const cs = getComputedStyle(span);
      const size = parseFloat(cs.fontSize);

      // The word, drawn solid off screen, is the mask the dots sample.
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const o = off.getContext("2d", { willReadFrequently: true });
      if (!o) return;
      o.scale(dpr, dpr);
      o.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      if ("letterSpacing" in o) o.letterSpacing = cs.letterSpacing;
      const m = o.measureText(children);
      // Where the browser puts the baseline: the font's box centred in the line.
      const fa = m.fontBoundingBoxAscent ?? size * 0.97;
      const fd = m.fontBoundingBoxDescent ?? size * 0.24;
      o.fillText(children, 0, (height - fa - fd) / 2 + fa);
      const mask = o.getImageData(0, 0, w, h).data;

      cv.width = w;
      cv.height = h;
      cv.style.width = `${width}px`;
      cv.style.height = `${height}px`;
      const ctx = cv.getContext("2d");
      if (!ctx) return;
      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, "#cc9166");
      grad.addColorStop(0.5, "#f0d4a0");
      grad.addColorStop(1, "#b8913f");
      ctx.fillStyle = grad;
      const step = Math.max(3, size / 13) * dpr;
      for (let y = step / 2; y < h; y += step)
        for (let x = step / 2; x < w; x += step)
          if (mask[(Math.floor(y) * w + Math.floor(x)) * 4 + 3] > 120) {
            ctx.beginPath();
            ctx.arc(x, y, step * 0.38, 0, Math.PI * 2);
            ctx.fill();
          }
    };
    document.fonts.ready.then(draw);
    const ro = new ResizeObserver(draw);
    ro.observe(span);
    return () => ro.disconnect();
  }, [children]);

  return (
    <span ref={word} className="relative inline-block">
      <span className="text-transparent">{children}</span>
      <canvas ref={canvas} aria-hidden className="pointer-events-none absolute left-0 top-0" />
    </span>
  );
};

/** A sharp cover image until play is pressed, then the real player. YouTube's
    own embed shows a 480x360 cover, which blurs at this size. */
export const MatchVideo = ({ id, title }: { id: string; title: string }) => {
  const [playing, setPlaying] = useState(false);
  if (playing)
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
        title={title}
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
        className="match-frame h-full w-full"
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

/** The record by season, newest first: the season on the left, its
    tournaments, medals and match videos on the right. It opens on the
    national circuit title those medals add up to, with its source. */
const RecordFrame = () => (
  <div className="frame px-5 py-10 sm:px-10 sm:py-12">
    <div className="reveal flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
      <h3 className="record-title">
        The <DotWord>record</DotWord>
        <br />
        behind the racket
      </h3>
      <div className="honours flex items-center gap-4">
        <img
          src={CIRCUIT.logo}
          alt={CIRCUIT.alt}
          width={40}
          height={40}
          loading="lazy"
          decoding="async"
          className="h-10 w-auto shrink-0 object-contain"
        />
        <div className="min-w-0">
          <p className="font-medium leading-snug text-[hsl(var(--line))]">{CIRCUIT.label}</p>
          <p className="mt-1 text-sm text-[hsl(var(--line-dim))]">
            <span className="num year-gold">{CIRCUIT.year}</span> {CIRCUIT.detail}
          </p>
        </div>
        <a
          href={CIRCUIT.profile}
          target="_blank"
          rel="noopener noreferrer"
          className="chip ml-2 shrink-0 transition-colors hover:bg-[var(--strong)] hover:text-[var(--on-strong)]"
        >
          Profile
        </a>
      </div>
    </div>

    {/* Each season folds to one line: the newest starts open, the rest
        show their medals and open on click. */}
    <ol className="reveal mt-10">
      {SEASONS.slice()
        .reverse()
        .map(({ season, medals }, i) => {
          const gold = medals.filter((m) => m.metal === "Gold").length;
          const silver = medals.length - gold;
          const videos = MATCHES.filter((m) => m.season === season);
          const photos = PHOTOS.filter((p) => p.season === season);
          const tournaments = tournamentsOf(medals);
          return (
            <li key={season} className="border-t border-[hsl(var(--rule-strong))]">
              <details className="season" open={i === 0}>
                <summary className="grid grid-cols-[1fr_auto] items-center gap-x-10 gap-y-1 py-4 md:grid-cols-[11rem_1fr_auto]">
                  <h4 className="year-gold justify-self-start text-xl font-medium tabular-nums tracking-[-0.02em]">
                    {season}
                  </h4>
                  <p className="col-start-1 row-start-2 text-sm text-[hsl(var(--line-faint))] md:col-start-2 md:row-start-1">
                    {[
                      gold && plural(gold, "gold"),
                      silver && plural(silver, "silver"),
                    ]
                      .filter(Boolean)
                      .join(", ")}
                  </p>
                  <span aria-hidden className="season-icon tab-pill-icon col-start-2 row-span-2 row-start-1 md:col-start-3 md:row-span-1" />
                </summary>

                <div className="min-w-0 pb-7 md:pl-[13.5rem]">
                  <ul>
                    {tournaments.map(([tournament, won]) => (
                      <li
                        key={tournament}
                        className="grid gap-x-4 gap-y-1.5 border-t border-[hsl(var(--rule))] py-3 first:border-t-0 first:pt-0 sm:grid-cols-[1fr_auto] sm:items-center"
                      >
                        <div className="min-w-0">
                          <p className="text-sm text-[hsl(var(--line))]">{tournament.replace(/^\d{4} /, "")}</p>
                          <p className="mt-0.5 text-xs text-[hsl(var(--line-faint))]">
                            {MONTH.format(new Date(won[0].date))}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {won.map((m) => (
                            <span key={`${m.metal}-${m.event}`} className={`medal-chip medal-chip-${m.metal.toLowerCase()}`}>
                              {/* The chip's colour shows the metal; this says it in words. */}
                              <span className="sr-only">{m.metal}, </span>
                              {SHORT[m.event]}
                            </span>
                          ))}
                        </div>
                      </li>
                    ))}
                  </ul>
                  {videos.length + photos.length > 0 && (
                    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {photos.map((p) => (
                        <figure key={p.src}>
                          <img
                            src={p.src}
                            alt={p.alt}
                            loading="lazy"
                            decoding="async"
                            width={1920}
                            height={1280}
                            className="full-colour aspect-video w-full rounded-[14px] object-cover"
                          />
                          {p.caption && (
                            <figcaption className="mt-2.5 text-sm font-medium text-[hsl(var(--line))]">
                              {p.caption}
                            </figcaption>
                          )}
                        </figure>
                      ))}
                      {videos.map((m) => (
                        <figure key={m.youtubeId}>
                          <div className="aspect-video overflow-hidden rounded-[14px] bg-black">
                            <MatchVideo
                              id={m.youtubeId}
                              title={[m.title, m.event, m.year].filter(Boolean).join(", ")}
                            />
                          </div>
                          <figcaption className="mt-2.5">
                            <p className="text-sm font-medium text-[hsl(var(--line))]">{m.title}</p>
                            {(m.event || m.year) && (
                              <p className="mt-0.5 text-xs text-[hsl(var(--line-dim))]">
                                {m.event} {m.year && <span className="year-gold">{m.year}</span>}
                              </p>
                            )}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  )}
                </div>
              </details>
            </li>
          );
        })}
    </ol>
  </div>
);

export default RecordFrame;
