import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { field, lessons, research, scenes, type FieldRow } from "../data";
import { Eyebrow, Lines, Reveal } from "./ui";
import { cn } from "../utils/cn";

/* ===================== The field: honest comparison ===================== */
const metricsDef: { key: keyof Pick<FieldRow, "height" | "weight" | "payload" | "runtime">; label: string; unit: string; hint: string }[] = [
  { key: "height", label: "Height", unit: "cm", hint: "Fits through a standard doorway and reaches a kitchen shelf." },
  { key: "weight", label: "Weight", unit: "kg", hint: "Lighter is easier to carry, to certify and to trust in a living room." },
  { key: "payload", label: "Payload", unit: "kg", hint: "Atlas shown at its sustained rating; it peaks at 50 kg." },
  { key: "runtime", label: "Runtime", unit: "h", hint: "Claimed runtime per charge. Real mixed-task time is usually lower." },
];

export function Field() {
  const [m, setM] = useState(1);
  const def = metricsDef[m];
  const max = Math.max(...field.map((r) => r[def.key]));

  return (
    <section id="field" className="relative overflow-hidden bg-paper py-28 md:py-44">
      <div className="mx-auto max-w-6xl px-6">
        <Eyebrow>The field, honestly</Eyebrow>
        <Lines
          className="mt-6 text-[clamp(2.6rem,6.4vw,5.8rem)] font-semibold leading-[0.95] tracking-[-0.05em]"
          lines={["Others got here first.", <span key="d" className="font-serif font-normal italic">We studied every one.</span>]}
        />
        <Reveal>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-steel">
            Figure, Tesla, Boston Dynamics, Agility, 1X and Apptronik have each shown something real. We read their specification sheets, watched their demonstrations and compared them with the design we want. Pick a measure to see where everyone stands.
          </p>
        </Reveal>

        {/* tabs */}
        <div className="mt-12 inline-flex rounded-full border border-ink/20 p-1">
          {metricsDef.map((d, i) => (
            <button
              key={d.key}
              onClick={() => setM(i)}
              data-cursor="hover"
              className={cn(
                "relative rounded-full px-4 py-2.5 text-sm font-medium transition-colors duration-300 md:px-6",
                m === i ? "text-paper" : "text-steel hover:text-ink"
              )}
            >
              {m === i && <motion.span layoutId="field-tab" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
              <span className="relative">{d.label}</span>
            </button>
          ))}
        </div>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ash">{def.hint}</p>

        {/* bars */}
        <div className="mt-8 space-y-2.5">
          {field.map((r, i) => {
            const v = r[def.key];
            return (
              <Reveal key={r.name} delay={i * 0.04} y={20}>
                <div className="group relative flex items-center gap-4 md:gap-6">
                  <div className="w-28 shrink-0 md:w-48">
                    <div className={cn("text-sm font-semibold tracking-tight md:text-lg", r.us && "text-signal")}>{r.name}</div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-ash">{r.maker}</div>
                  </div>
                  <div className="relative h-12 flex-1 rounded-full bg-bone md:h-14">
                    <motion.div
                      className={cn("absolute left-0 top-0 flex h-full items-center justify-end rounded-full pr-1.5", r.us ? "bg-ink" : "bg-ash/60 group-hover:bg-steel")}
                      animate={{ width: `${Math.max(14, (v / max) * 100)}%` }}
                      transition={{ type: "spring", stiffness: 90, damping: 18 }}
                    >
                      <span className={cn("grid h-9 min-w-9 place-items-center rounded-full px-2.5 text-sm font-semibold tabular-nums md:h-11 md:min-w-11", r.us ? "bg-paper text-ink" : "bg-paper text-ink")}>
                        {v}
                        <span className="ml-0.5 text-[10px] font-normal text-ash">{def.unit}</span>
                      </span>
                    </motion.div>
                  </div>
                  <div className="hidden w-64 text-[13px] leading-snug text-steel xl:block">{r.note}</div>
                </div>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-6 max-w-3xl font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-ash">
          Competitor figures come from manufacturer pages and public industry reports in 2026. They are approximate, and several are claimed rather than independently measured. DBIT Origin figures are design targets.
        </p>

        {/* lessons */}
        <div className="mt-20 grid gap-3 md:grid-cols-3">
          {lessons.map((l, i) => (
            <Reveal key={l.n} delay={i * 0.1}>
              <div className="h-full rounded-[2.2rem] border border-ink/15 bg-bone/60 p-7">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-ink font-mono text-sm text-paper">{l.n}</span>
                <h4 className="mt-5 text-xl font-semibold tracking-[-0.03em]">{l.t}</h4>
                <p className="mt-2 text-[14px] leading-relaxed text-steel">{l.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===================== Research: draggable arches ===================== */
export function Research() {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [limit, setLimit] = useState(0);
  useEffect(() => {
    const measure = () => {
      if (outer.current && inner.current) setLimit(Math.max(0, inner.current.scrollWidth - outer.current.clientWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    const t = setTimeout(measure, 900);
    return () => {
      window.removeEventListener("resize", measure);
      clearTimeout(t);
    };
  }, []);

  return (
    <section id="research" className="relative overflow-hidden bg-bone py-28 grain md:py-44">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-6 md:flex-row md:items-end">
        <div>
          <Eyebrow>Research</Eyebrow>
          <Lines
            className="mt-6 text-[clamp(2.6rem,6.4vw,5.8rem)] font-semibold leading-[0.95] tracking-[-0.05em]"
            lines={["Six open questions", <span key="e" className="font-serif font-normal italic">we work on daily.</span>]}
          />
        </div>
        <div className="flex items-center gap-4">
          <span className="relative grid h-24 w-24 place-items-center rounded-full bg-ink font-mono text-[11px] uppercase tracking-[0.14em] text-paper">
            <span className="pulse-ring absolute inset-0 rounded-full bg-ink/30" />
            <span className="relative">Drag →</span>
          </span>
        </div>
      </div>

      <div ref={outer} className="mt-16 overflow-hidden pl-6 md:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]">
        <motion.div
          ref={inner}
          drag="x"
          dragConstraints={{ left: -limit - 24, right: 0 }}
          dragElastic={0.12}
          className="flex w-max cursor-grab gap-6 pr-10 active:cursor-grabbing"
        >
          {research.map((r, i) => (
            <motion.div
              key={r.t}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 60 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.9, delay: i * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
              className={cn("w-[260px] shrink-0 md:w-[320px]", i % 2 ? "md:mt-16" : "")}
            >
              <div className="group relative h-[390px] overflow-hidden rounded-t-full bg-fog md:h-[480px]">
                <img
                  src={r.image}
                  alt={r.t}
                  draggable={false}
                  className="h-full w-full scale-100 object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  style={{ objectPosition: r.pos }}
                />
                <span className="absolute left-1/2 top-5 -translate-x-1/2 rounded-full bg-paper/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em]">
                  Lab 0{i + 1}
                </span>
              </div>
              <div className="mt-5 flex items-start justify-between gap-3 px-2">
                <div>
                  <h4 className="text-xl font-semibold tracking-[-0.03em]">{r.t}</h4>
                  <p className="mt-1 text-[14px] leading-snug text-steel">{r.d}</p>
                </div>
                <span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/30 text-xs">↗</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ===================== A day with DBIT: circles that open ===================== */
function SceneLayer({ i, n, p }: { i: number; n: number; p: MotionValue<number> }) {
  const s = scenes[i];
  const b = i / n;
  const r = useTransform(p, i === 0 ? [0, 0.001] : [b - 0.13, b], i === 0 ? [150, 150] : [0, 150]);
  const clip = useTransform(r, (v) => `circle(${v}% at 50% 55%)`);
  const scale = useTransform(p, [b - 0.13, b + 0.2], [1.25, 1]);
  return (
    <motion.div style={{ clipPath: clip }} className="absolute inset-0" >
      <motion.img src={s.image} alt={s.title} style={{ scale }} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/40" />
      <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-7xl flex-col gap-4 px-6 pb-20 md:pb-24">
        <div className="font-mono text-[clamp(3.4rem,12vw,10rem)] font-medium leading-[0.85] tracking-[-0.06em] text-paper/95">{s.time}</div>
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:gap-14">
          <h3 className="text-[clamp(1.8rem,3.8vw,3.4rem)] font-semibold leading-none tracking-[-0.04em] text-paper md:w-[45%]">{s.title}</h3>
          <p className="max-w-md text-[15px] leading-relaxed text-paper/75">{s.body}</p>
        </div>
      </div>
    </motion.div>
  );
}

export function Life() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = scenes.length;
  const [active, setActive] = useState(0);
  useMotionValueEvent(p, "change", (v) => setActive(Math.max(0, Math.min(n - 1, Math.floor(v * n + 0.12)))));
  const hand = useTransform(p, [0, 1], [-60, 300]);

  return (
    <section ref={ref} className="relative h-[520vh] bg-ink">
      <div className="sticky top-0 h-screen overflow-hidden grain">
        {scenes.map((_, i) => (
          <SceneLayer key={i} i={i} n={n} p={p} />
        ))}

        <div className="pointer-events-none absolute inset-x-0 top-24 z-10 mx-auto flex max-w-7xl items-start justify-between px-6">
          <div>
            <Eyebrow light>A day with DBIT</Eyebrow>
            <p className="mt-4 max-w-[16rem] text-sm leading-snug text-paper/70">Four moments we are designing toward. Keep scrolling to open each one.</p>
          </div>
          <div className="relative hidden h-24 w-24 place-items-center rounded-full border border-paper/40 bg-ink/30 backdrop-blur md:grid">
            {[0, 90, 180, 270].map((d) => (
              <span key={d} className="absolute h-1 w-1 rounded-full bg-paper/70" style={{ transform: `rotate(${d}deg) translateY(-2.4rem)` }} />
            ))}
            <motion.span style={{ rotate: hand }} className="absolute h-[2.6rem] w-[1.5px] origin-bottom -translate-y-[1.3rem] rounded-full bg-paper" />
            <span className="h-2 w-2 rounded-full bg-signal" />
          </div>
        </div>

        {/* step pills */}
        <div className="absolute right-5 top-1/2 z-10 hidden -translate-y-1/2 flex-col gap-2 md:flex">
          {scenes.map((_, i) => (
            <span key={i} className={cn("w-2 rounded-full bg-paper transition-all duration-500", i === active ? "h-10 opacity-100" : "h-2 opacity-40")} />
          ))}
        </div>
      </div>
    </section>
  );
}
