import { useEffect, useState } from "react";
import { animate, motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { lenisRef } from "./ui";

/**
 * Opening sequence: a counter inside a ring, then the black cover
 * "unboxes" through a circular iris that grows from the centre.
 */
export default function Preloader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<"count" | "open" | "gone">("count");
  const radius = useMotionValue(0);
  const mask = useMotionTemplate`radial-gradient(circle at 50% 50%, transparent ${radius}vmax, #0a0a0b calc(${radius}vmax + 1px))`;

  useEffect(() => {
    document.body.style.overflow = "hidden";
    lenisRef?.stop();
    const c = animate(0, 100, {
      duration: 2.4,
      ease: [0.6, 0.05, 0.2, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => {
        setPhase("open");
        onDone();
        animate(radius, 90, {
          duration: 1.5,
          ease: [0.7, 0, 0.2, 1],
          onComplete: () => {
            setPhase("gone");
            document.body.style.overflow = "";
            lenisRef?.start();
          },
        });
      },
    });
    return () => c.stop();
  }, []);

  if (phase === "gone") return null;
  const C = 2 * Math.PI * 70;

  return (
    <motion.div
      className="fixed inset-0 z-[200] grid place-items-center text-paper"
      style={{ WebkitMaskImage: mask, maskImage: mask, background: "#0a0a0b" }}
    >
      <motion.div
        className="relative grid place-items-center"
        animate={phase === "open" ? { scale: 0.6, opacity: 0 } : {}}
        transition={{ duration: 0.6, ease: "easeIn" }}
      >
        <svg width="190" height="190" viewBox="0 0 190 190" className="-rotate-90">
          <circle cx="95" cy="95" r="70" fill="none" stroke="rgba(238,237,233,.14)" strokeWidth="1.5" />
          <circle
            cx="95"
            cy="95"
            r="70"
            fill="none"
            stroke="#eeede9"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - count / 100)}
          />
        </svg>
        <div className="absolute text-center">
          <div className="font-sans text-5xl font-semibold tracking-tight tabular-nums">{count}</div>
        </div>
        <div className="absolute -bottom-16 whitespace-nowrap text-center font-mono text-[11px] uppercase tracking-[0.3em] text-paper/60">
          DBIT · by DYPOL LABS
        </div>
      </motion.div>
    </motion.div>
  );
}
