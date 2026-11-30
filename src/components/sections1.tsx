import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { chores, img } from "../data";
import { CircleText, Eyebrow, Lines, Pill, Reveal } from "./ui";

/* ===================== Marquee of everyday tasks ===================== */
export function Marquee() {
  const half = chores.length / 2;
  const row = (items: string[], cls: string) => (
    <div className="flex w-max gap-3 py-1.5">
      <div className={`flex shrink-0 gap-3 ${cls}`} style={{ width: "max-content" }}>
        {[...items, ...items].map((c, i) => (
          <span
            key={i}
            className="flex items-center gap-3 rounded-full border border-ink/20 bg-paper px-6 py-3.5 text-lg font-medium tracking-tight text-ink md:text-2xl"
          >
            <span className="h-2 w-2 rounded-full bg-ink" />
            {c}
          </span>
        ))}
      </div>
    </div>
  );
  return (
    <section className="relative overflow-hidden bg-bone py-16 md:py-24">
      <div className="mx-auto mb-10 flex max-w-7xl items-center justify-between px-6">
        <Eyebrow>The actual job description</Eyebrow>
        <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-ash md:block">Things people ask robots to do</span>
      </div>
      <div className="marquee-wrap">
        <div className="overflow-hidden">{row(chores.slice(0, half), "marquee-left")}</div>
        <div className="mt-1 overflow-hidden">{row(chores.slice(half), "marquee-right")}</div>
      </div>
    </section>
  );
}

/* ===================== Manifesto (scroll-lit words) ===================== */
type Tok = string | { pic: string; pos?: string };

const tokens: Tok[] = [
  ..."We don't build robots to impress a stage.".split(" "),
  { pic: img.hand, pos: "55% 45%" },
  ..."We build them to carry the groceries upstairs,".split(" "),
  { pic: img.kitchen, pos: "40% 50%" },
  ..."hand over a glass of water, and be there at 3 a.m. when someone needs a steady arm to stand.".split(" "),
  { pic: img.care, pos: "40% 25%" },
];

function Word({ children, range, progress }: { children: ReactNode; range: [number, number]; progress: MotionValue<number> }) {
  const o = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity: o }} className="mr-[0.28em] inline-block">
      {children}
    </motion.span>
  );
}

export function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const n = tokens.length;
  return (
    <section ref={ref} className="relative bg-paper px-6 py-32 md:py-56">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>Why DBIT exists</Eyebrow>
        <p className="mt-10 text-[clamp(2rem,5.4vw,4.9rem)] font-semibold leading-[1.06] tracking-[-0.045em]">
          {tokens.map((t, i) => {
            const range: [number, number] = [i / n, Math.min(1, (i + 2.5) / n)];
            if (typeof t === "string")
              return (
                <Word key={i} range={range} progress={scrollYProgress}>
                  {t}
                </Word>
              );
            return (
              <Word key={i} range={range} progress={scrollYProgress}>
                <span
                  className="relative -mb-[0.1em] inline-block h-[0.82em] w-[1.9em] overflow-hidden rounded-full align-baseline"
                  style={{ backgroundImage: `url(${t.pic})`, backgroundSize: "cover", backgroundPosition: t.pos }}
                />
              </Word>
            );
          })}
        </p>
        <Reveal className="mt-14 flex flex-wrap items-center gap-4" delay={0.1}>
          <Pill href="#technology">See how it's built</Pill>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ash">Research by DBIT · DYPOL LABS</span>
        </Reveal>
      </div>
    </section>
  );
}

/* ===================== Unboxing: a circle that opens ===================== */
export function Unbox() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const size = useTransform(p, [0, 0.5], ["15vmin", "170vmax"]);
  const imgScale = useTransform(p, [0, 0.6], [1.7, 1]);
  const introOpacity = useTransform(p, [0, 0.18], [1, 0]);
  const introY = useTransform(p, [0, 0.2], [0, -80]);
  const ringRot = useTransform(p, [0, 0.5], [0, 220]);
  const outroOpacity = useTransform(p, [0.52, 0.66], [0, 1]);
  const outroY = useTransform(p, [0.52, 0.68], [60, 0]);
  const c1 = useTransform(p, [0.62, 0.74], [0, 1]);
  const c2 = useTransform(p, [0.7, 0.82], [0, 1]);
  const c3 = useTransform(p, [0.78, 0.9], [0, 1]);

  return (
    <section ref={ref} className="relative h-[380vh] bg-ink text-paper">
      <div className="sticky top-0 grid h-screen place-items-center overflow-hidden grain grain-light">
        {/* intro copy */}
        <motion.div style={{ opacity: introOpacity, y: introY }} className="absolute inset-x-0 top-[12%] z-10 text-center">
          <Eyebrow light>Unboxing</Eyebrow>
          <h2 className="mt-6 text-[clamp(2.6rem,8vw,7rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
            Open it <span className="font-serif font-normal italic">up.</span>
          </h2>
        </motion.div>

        {/* rotating text around the closed circle */}
        <motion.div style={{ opacity: introOpacity, rotate: ringRot }} className="pointer-events-none absolute z-10 text-paper/70">
          <CircleText text="Scroll to unbox · Scroll to unbox · Scroll to unbox · " size={340} fontSize={11} />
        </motion.div>

        {/* expanding circle */}
        <motion.div
          style={{ width: size, height: size }}
          className="relative z-0 overflow-hidden rounded-full border border-paper/30 bg-graphite"
        >
          <motion.img
            src={img.face}
            alt="Close-up of the DBIT Origin head and visor"
            style={{ scale: imgScale, marginLeft: "-50vw", marginTop: "-50vh" }}
            className="absolute left-1/2 top-1/2 h-screen w-screen object-cover object-[50%_32%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-ink/30" />
        </motion.div>

        {/* outro copy */}
        <motion.div
          style={{ opacity: outroOpacity, y: outroY }}
          className="absolute bottom-[8%] left-6 z-10 max-w-xl md:left-[6%]"
        >
          <Eyebrow light>DBIT Origin · head module</Eyebrow>
          <h3 className="mt-5 text-[clamp(2.4rem,6vw,5.2rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
            A face that <span className="font-serif font-normal italic">doesn't pretend.</span>
          </h3>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-paper/70">
            No painted-on smile, no uncanny skin. A calm visor, honest sensors, and a shape people find easy to be around. The head carries the cameras, the microphones and a soft light that tells you when it's listening.
          </p>
        </motion.div>

        {/* callouts */}
        <motion.span style={{ opacity: c1 }} className="absolute right-[8%] top-[24%] z-10 hidden items-center gap-3 rounded-full border border-paper/30 bg-ink/50 py-2 pl-2 pr-5 text-sm backdrop-blur md:flex">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-paper font-mono text-[10px] text-ink">01</span>
          Six-camera visor
        </motion.span>
        <motion.span style={{ opacity: c2 }} className="absolute right-[20%] top-[46%] z-10 hidden items-center gap-3 rounded-full border border-paper/30 bg-ink/50 py-2 pl-2 pr-5 text-sm backdrop-blur md:flex">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-paper font-mono text-[10px] text-ink">02</span>
          Four-mic array
        </motion.span>
        <motion.span style={{ opacity: c3 }} className="absolute bottom-[22%] right-[8%] z-10 hidden items-center gap-3 rounded-full border border-paper/30 bg-ink/50 py-2 pl-2 pr-5 text-sm backdrop-blur md:flex">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-paper font-mono text-[10px] text-ink">03</span>
          Listening light
        </motion.span>
      </div>
    </section>
  );
}

/* re-export for tidy imports */
export { Lines };
