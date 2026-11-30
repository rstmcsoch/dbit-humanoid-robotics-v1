import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { anatomy, img, metrics, models } from "../data";
import { Counter, Eyebrow, Lines, Pill, Reveal } from "./ui";
import { cn } from "../utils/cn";

/* ===================== Models: horizontal slide ===================== */
export function Models() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  useEffect(() => {
    const measure = () => {
      if (track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    const t = setTimeout(measure, 800);
    return () => {
      window.removeEventListener("resize", measure);
      clearTimeout(t);
    };
  }, []);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(p, [0, 1], [0, -dist]);
  const dot = useTransform(p, [0, 1], ["0%", "100%"]);
  const bgText = useTransform(p, [0, 1], ["0%", "-30%"]);

  return (
    <section ref={ref} id="robots" className="relative h-[500vh] bg-bone">
      <div className="sticky top-0 h-screen overflow-hidden grain">
        <motion.div
          style={{ x: bgText }}
          className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[32vw] font-bold leading-none tracking-[-0.06em] text-ink/[0.045]"
        >
          ORIGIN FORGE CARE
        </motion.div>

        <motion.div ref={track} style={{ x }} className="relative flex h-full w-max items-center gap-10 pl-[6vw] pr-[10vw] md:gap-20">
          {/* intro */}
          <div className="w-[82vw] shrink-0 md:w-[34vw]">
            <Eyebrow>The family</Eyebrow>
            <Lines
              className="mt-6 text-[clamp(2.6rem,6.2vw,5.6rem)] font-semibold leading-[0.95] tracking-[-0.05em]"
              lines={["Three robots,", <span key="a" className="font-serif font-normal italic">one body plan.</span>]}
            />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-steel">
              Origin, Forge and Care share the same joints, hands and software. Only the frame, shell and safety limits change, so every lesson from one carries to the others.
            </p>
            <div className="mt-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ash">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-ink/25">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6H10M10 6L6 2M10 6L6 10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              Keep scrolling
            </div>
          </div>

          {models.map((m, i) => (
            <article key={m.name} className="flex w-[84vw] shrink-0 flex-col items-center gap-6 md:w-[min(62vw,860px)] md:flex-row md:gap-12">
              <div
                className="relative h-[38vh] w-[28vh] shrink-0 overflow-hidden rounded-t-full bg-fog md:h-[70vh] md:w-[52.5vh]"
              >
                <div
                  className="absolute inset-0 scale-110"
                  style={{ backgroundImage: `url(${img.lineup})`, backgroundSize: "auto 100%", backgroundPosition: m.pos, backgroundRepeat: "no-repeat" }}
                />
                <span className="absolute left-1/2 top-[7%] -translate-x-1/2 rounded-full bg-paper/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em]">
                  DBIT {m.name}
                </span>
              </div>
              <div className="max-w-md">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-ink font-mono text-xs text-paper">{m.no}</span>
                  <span className="rounded-full border border-ink/25 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-steel">{m.tag}</span>
                </div>
                <h3 className="mt-4 text-[clamp(3rem,7vw,6.5rem)] font-semibold leading-[0.9] tracking-[-0.06em]">{m.name}</h3>
                <p className="mt-4 text-[14px] leading-relaxed text-steel md:text-[15px]">{m.blurb}</p>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {m.specs.map(([k, v]) => (
                    <div key={k} className="grid h-[5.2rem] w-[5.2rem] place-items-center rounded-full border border-ink/20 bg-paper/60 text-center md:h-[5.8rem] md:w-[5.8rem]">
                      <div>
                        <div className="text-[15px] font-semibold leading-none tracking-tight md:text-base">{v}</div>
                        <div className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-ash">{k}</div>
                      </div>
                    </div>
                  ))}
                </div>
                {i === 0 && <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-ash">Design targets · prototype phase</p>}
              </div>
            </article>
          ))}

          {/* outro circle */}
          <div className="grid h-[70vw] w-[70vw] shrink-0 place-items-center rounded-full bg-ink p-10 text-center text-paper md:h-[62vh] md:w-[62vh]">
            <div>
              <p className="text-3xl font-semibold leading-tight tracking-[-0.04em] md:text-4xl">
                Want to see one <span className="font-serif font-normal italic">move?</span>
              </p>
              <div className="mt-6 flex justify-center">
                <Pill variant="light" href="#join">Join the waitlist</Pill>
              </div>
            </div>
          </div>
        </motion.div>

        {/* progress pill */}
        <div className="absolute bottom-8 left-1/2 h-9 w-56 -translate-x-1/2 rounded-full border border-ink/20 bg-paper/60 px-1.5 backdrop-blur">
          <div className="relative h-full">
            <motion.span style={{ left: dot }} className="absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===================== Anatomy: circular dial ===================== */
export function Anatomy() {
  const [active, setActive] = useState(0);
  const a = anatomy[active];
  const n = anatomy.length;

  return (
    <section id="technology" className="relative overflow-hidden bg-paper py-28 md:py-44">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow>Technology</Eyebrow>
            <Lines
              className="mt-6 text-[clamp(2.6rem,6.4vw,5.8rem)] font-semibold leading-[0.95] tracking-[-0.05em]"
              lines={["Five systems.", <span key="b" className="font-serif font-normal italic">One calm machine.</span>]}
            />
          </div>
          <Reveal>
            <p className="max-w-sm text-[15px] leading-relaxed text-steel">
              Select a node on the dial to open that part of the robot. Everything here is designed in-house at DYPOL LABS, from the fingertip skin to the control loop.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-8">
          {/* dial */}
          <Reveal>
            <div className="relative mx-auto aspect-square w-[min(88vw,560px)]">
              <div className="spin-slower absolute inset-0 rounded-full border border-dashed border-ink/30" />
              <div className="absolute inset-[9%] rounded-full border border-ink/10" />
              <div className="absolute inset-[18%] overflow-hidden rounded-full bg-graphite grain">
                <AnimatePresence mode="popLayout">
                  <motion.img
                    key={a.key}
                    src={a.image}
                    alt={a.key}
                    initial={{ clipPath: "circle(0% at 50% 50%)", scale: 1.3 }}
                    animate={{ clipPath: "circle(75% at 50% 50%)", scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }}
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{ objectPosition: a.pos }}
                  />
                </AnimatePresence>
              </div>
              {anatomy.map((s, i) => {
                const ang = (-90 + (360 / n) * i) * (Math.PI / 180);
                const left = 50 + 49.5 * Math.cos(ang);
                const top = 50 + 49.5 * Math.sin(ang);
                const on = i === active;
                return (
                  <button
                    key={s.key}
                    onClick={() => setActive(i)}
                    aria-label={s.key}
                    data-cursor="hover"
                    className="group absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${left}%`, top: `${top}%` }}
                  >
                    {on && <span className="pulse-ring absolute inset-0 rounded-full bg-ink/40" />}
                    <span
                      className={cn(
                        "relative grid h-14 w-14 place-items-center rounded-full border font-mono text-xs transition-all duration-500",
                        on ? "scale-110 border-ink bg-ink text-paper" : "border-ink/30 bg-paper text-ink group-hover:bg-bone"
                      )}
                    >
                      0{i + 1}
                    </span>
                    <span
                      className={cn(
                        "pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-paper transition-opacity",
                        on ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                      )}
                    >
                      {s.key}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* readout */}
          <div className="min-h-[24rem] lg:pl-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={a.key}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-ash">
                  0{active + 1} / 0{n} — {a.key}
                </span>
                <h3 className="mt-4 text-[clamp(1.9rem,3.6vw,3.2rem)] font-semibold leading-[1.02] tracking-[-0.04em]">{a.title}</h3>
                <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-steel">{a.body}</p>
                <div className="mt-8 flex flex-wrap gap-2.5">
                  {a.figs.map(([v, l]) => (
                    <div key={l} className="flex items-baseline gap-2 rounded-full border border-ink/20 px-5 py-3">
                      <span className="text-xl font-semibold tracking-tight">{v}</span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ash">{l}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="mt-10 flex gap-2">
              <button
                onClick={() => setActive((active - 1 + n) % n)}
                aria-label="Previous"
                data-cursor="hover"
                className="grid h-12 w-12 place-items-center rounded-full border border-ink/30 transition-colors hover:bg-ink hover:text-paper"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M12 7H2M2 7L6 3M2 7L6 11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <button
                onClick={() => setActive((active + 1) % n)}
                aria-label="Next"
                data-cursor="hover"
                className="grid h-12 w-12 place-items-center rounded-full bg-ink text-paper transition-transform hover:scale-105"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7H12M12 7L8 3M12 7L8 11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===================== Metrics: rings ===================== */
export function Metrics() {
  const C = 2 * Math.PI * 70;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yA = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const yB = useTransform(scrollYProgress, [0, 1], [-40, 80]);
  return (
    <section ref={ref} className="relative overflow-hidden bg-ink py-28 text-paper grain grain-light md:py-44">
      <div className="mx-auto max-w-7xl px-6">
        <Eyebrow light>Spec sheet</Eyebrow>
        <Lines
          className="mt-6 max-w-4xl text-[clamp(2.4rem,6vw,5.4rem)] font-semibold leading-[0.97] tracking-[-0.05em]"
          lines={["The numbers we are", <span key="c" className="font-serif font-normal italic">building toward.</span>]}
        />
        <div className="mt-20 flex flex-wrap justify-center gap-x-8 gap-y-14 md:justify-between">
          {metrics.map((m, i) => (
            <motion.div key={m.label} style={{ y: i % 2 ? yA : yB }} className="w-[11.5rem] text-center">
              <div className="relative mx-auto grid h-[11.5rem] w-[11.5rem] place-items-center">
                <svg viewBox="0 0 160 160" className="absolute inset-0 -rotate-90">
                  <circle cx="80" cy="80" r="70" fill="none" stroke="rgba(238,237,233,.12)" strokeWidth="2" />
                  <motion.circle
                    cx="80"
                    cy="80"
                    r="70"
                    fill="none"
                    stroke="#eeede9"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray={C}
                    initial={{ strokeDashoffset: C }}
                    whileInView={{ strokeDashoffset: C * (1 - m.pct) }}
                    viewport={{ once: true }}
                    transition={{ duration: 2, delay: i * 0.12, ease: [0.2, 0.7, 0.2, 1] }}
                  />
                </svg>
                <div className="text-5xl font-semibold tracking-[-0.05em]">
                  <Counter to={m.value} suffix={m.suffix} />
                </div>
              </div>
              <div className="mt-4 text-sm font-medium">{m.label}</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/45">{m.note}</div>
            </motion.div>
          ))}
        </div>
        <p className="mx-auto mt-20 max-w-xl text-center font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-paper/40">
          Design targets for DBIT Origin. Values may change as prototypes are tested.
        </p>
      </div>
    </section>
  );
}
