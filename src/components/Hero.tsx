import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { img } from "../data";
import { Pill, CircleText, Eyebrow } from "./ui";

export default function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // scroll parallax
  const bigTextY = useTransform(scrollYProgress, [0, 1], ["0%", "38%"]);
  const bigTextScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const archY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const archScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const leftY = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
  const rightY = useTransform(scrollYProgress, [0, 1], ["0%", "-90%"]);
  const badgeY = useTransform(scrollYProgress, [0, 1], ["0%", "-140%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // mouse parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 60, damping: 18 });
  const smy = useSpring(my, { stiffness: 60, damping: 18 });
  const tx1 = useTransform(smx, (v) => v * -22);
  const ty1 = useTransform(smy, (v) => v * -14);
  const tx2 = useTransform(smx, (v) => v * 36);
  const ty2 = useTransform(smy, (v) => v * 24);
  const tx3 = useTransform(smx, (v) => v * -50);

  return (
    <section
      ref={ref}
      id="top"
      className="relative h-[130vh] min-h-[860px] bg-paper"
      onMouseMove={(e) => {
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
    >
      <div className="sticky top-0 h-screen min-h-[760px] overflow-hidden grain">
        {/* background rings */}
        <motion.div style={{ x: tx1, y: ty1 }} className="pointer-events-none absolute inset-0 grid place-items-center">
          <div className="h-[min(110vw,1100px)] w-[min(110vw,1100px)] rounded-full border border-ink/10" />
        </motion.div>
        <motion.div style={{ x: tx2, y: ty2 }} className="pointer-events-none absolute inset-0 grid place-items-center">
          <div className="h-[min(82vw,800px)] w-[min(82vw,800px)] rounded-full border border-ink/10" />
        </motion.div>

        {/* giant wordmark */}
        <motion.div
          style={{ y: bigTextY, scale: bigTextScale, x: tx1 }}
          className="pointer-events-none absolute inset-x-0 top-[18%] flex select-none justify-center"
        >
          <motion.h1
            initial={{ y: "30%", opacity: 0 }}
            animate={ready ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 1.4, ease: [0.2, 0.75, 0.15, 1] }}
            className="text-[clamp(11rem,40vw,34rem)] font-bold leading-[0.8] tracking-[-0.07em] text-ink/[0.07]"
          >
            DBIT
          </motion.h1>
        </motion.div>

        {/* robot arch */}
        <div className="absolute bottom-[-8%] left-1/2 h-[82vh] min-h-[560px] w-[min(46vh,420px)] -translate-x-1/2">
        <motion.div
          style={{ y: archY, scale: archScale, x: tx2 }}
          className="h-full w-full"
        >
          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0% round 999px 999px 0 0)" }}
            animate={ready ? { clipPath: "inset(0% 0% 0% 0% round 999px 999px 0 0)" } : {}}
            transition={{ duration: 1.6, delay: 0.1, ease: [0.7, 0, 0.2, 1] }}
            className="relative h-full w-full overflow-hidden rounded-t-full bg-bone"
          >
            <motion.img
              src={img.hero}
              alt="DBIT Origin humanoid robot standing in a studio"
              style={{ y: imgY }}
              className="absolute inset-x-0 -top-[6%] h-[118%] w-full object-cover object-top"
            />
          </motion.div>
        </motion.div>
        </div>

        {/* left copy */}
        <motion.div
          style={{ y: leftY, opacity: fade }}
          className="absolute bottom-[14%] left-[5%] z-10 hidden max-w-[330px] lg:block"
        >
          <motion.div initial={{ opacity: 0, y: 30 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.2, duration: 1 }}>
            <Eyebrow>Humanoid robotics</Eyebrow>
            <p className="mt-5 text-[15px] leading-relaxed text-steel">
              We research, design and build human-like robots that work next to people, in kitchens, care homes and back rooms.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Pill href="#robots">Meet the robots</Pill>
              <Pill href="#technology" variant="outline" arrow={false}>
                How it works
              </Pill>
            </div>
          </motion.div>
        </motion.div>

        {/* headline right */}
        <motion.div
          style={{ y: rightY, opacity: fade, x: tx3 }}
          className="absolute right-[5%] top-[30%] z-10 hidden max-w-[360px] text-right lg:block"
        >
          <motion.div initial={{ opacity: 0, y: 40 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1, duration: 1.1 }}>
            <p className="text-[clamp(2rem,3.4vw,3.2rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
              A capable pair of hands for the{" "}
              <span className="font-serif text-[1.15em] font-normal italic">everyday.</span>
            </p>
          </motion.div>
        </motion.div>

        {/* mobile headline */}
        <div className="absolute inset-x-0 top-[17%] z-10 px-6 text-center lg:hidden">
          <p className="text-[2rem] font-semibold leading-[1.02] tracking-[-0.04em]">
            A capable pair of hands for the <span className="font-serif font-normal italic">everyday.</span>
          </p>
          <div className="mt-5 flex justify-center gap-2">
            <Pill href="#robots">Meet the robots</Pill>
          </div>
        </div>

        {/* floating specs in circles */}
        <motion.div style={{ y: badgeY, x: tx3 }} className="absolute left-[12%] top-[34%] z-10 hidden md:block">
          <motion.div
            initial={{ scale: 0 }}
            animate={ready ? { scale: 1 } : {}}
            transition={{ delay: 1.6, type: "spring", stiffness: 140, damping: 14 }}
            className="grid h-28 w-28 place-items-center rounded-full bg-ink text-center text-paper"
          >
            <div>
              <div className="text-3xl font-semibold tracking-tight">170</div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-paper/60">cm tall</div>
            </div>
          </motion.div>
        </motion.div>
        <motion.div style={{ y: rightY, x: tx1 }} className="absolute bottom-[26%] right-[14%] z-10 hidden md:block">
          <motion.div
            initial={{ scale: 0 }}
            animate={ready ? { scale: 1 } : {}}
            transition={{ delay: 1.8, type: "spring", stiffness: 140, damping: 14 }}
            className="grid h-24 w-24 place-items-center rounded-full border border-ink/25 bg-paper/70 text-center backdrop-blur"
          >
            <div>
              <div className="text-2xl font-semibold tracking-tight">42</div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-steel">joints</div>
            </div>
          </motion.div>
        </motion.div>

        {/* rotating badge */}
        <motion.div style={{ y: badgeY }} className="absolute bottom-[8%] right-[6%] z-10 hidden md:block">
          <div className="relative grid h-[150px] w-[150px] place-items-center">
            <CircleText text="A DYPOL LABS company · A DYPOL LABS company · " size={150} className="spin-slow absolute text-ink" fontSize={10.5} />
            <div className="grid h-14 w-14 place-items-center rounded-full bg-ink text-paper">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2V14M8 14L3 9M8 14L13 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
          </div>
        </motion.div>

        {/* bottom-left meta */}
        <motion.div style={{ opacity: fade }} className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 md:left-[5%] md:translate-x-0">
          <span className="rounded-full border border-ink/20 bg-paper/70 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-steel backdrop-blur">
            Scroll · 2026 prototype program
          </span>
        </motion.div>
      </div>
    </section>
  );
}
