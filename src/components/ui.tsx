import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useInView,
  animate,
} from "framer-motion";
import Lenis from "lenis";
import { cn } from "../utils/cn";

/* ---------- Smooth scroll ---------- */
export let lenisRef: Lenis | null = null;

export function useSmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.25, smoothWheel: true });
    lenisRef = lenis;
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef = null;
    };
  }, []);
}

export function scrollToHash(href: string) {
  if (!lenisRef) return;
  if (href === "#top") lenisRef.scrollTo(0, { duration: 1.6 });
  else lenisRef.scrollTo(href, { duration: 1.6 });
}

/* ---------- Pill button with liquid-fill hover ---------- */
export function Pill({
  children,
  variant = "dark",
  href,
  onClick,
  className,
  arrow = true,
  type,
}: {
  children: ReactNode;
  variant?: "dark" | "light" | "outline" | "outlineLight";
  href?: string;
  onClick?: () => void;
  className?: string;
  arrow?: boolean;
  type?: "button" | "submit";
}) {
  const styles = {
    dark: "bg-ink text-paper hover:text-ink",
    light: "bg-paper text-ink hover:text-paper",
    outline: "border border-ink/70 text-ink hover:text-paper",
    outlineLight: "border border-paper/50 text-paper hover:text-ink",
  }[variant];
  const fill = {
    dark: "bg-paper",
    light: "bg-ink",
    outline: "bg-ink",
    outlineLight: "bg-paper",
  }[variant];
  const content = (
    <>
      <span
        className={cn(
          "absolute left-1/2 top-full z-0 h-[260%] w-[130%] -translate-x-1/2 rounded-[50%] transition-all duration-500 ease-out group-hover:top-[-80%]",
          fill
        )}
      />
      <span className="relative z-10 flex items-center gap-3">
        {children}
        {arrow && (
          <span className="grid h-6 w-6 place-items-center rounded-full border border-current transition-transform duration-500 group-hover:rotate-45">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M2 8L8 2M8 2H3M8 2V7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        )}
      </span>
    </>
  );
  const cls = cn(
    "group relative inline-flex items-center overflow-hidden rounded-full py-3 pl-6 pr-4 text-sm font-medium tracking-tight transition-colors duration-500",
    !arrow && "pr-6",
    styles,
    className
  );
  if (href)
    return (
      <a
        href={href}
        className={cls}
        data-cursor="hover"
        onClick={(e) => {
          if (href.startsWith("#")) {
            e.preventDefault();
            scrollToHash(href);
          }
          onClick?.();
        }}
      >
        {content}
      </a>
    );
  return (
    <button type={type ?? "button"} onClick={onClick} className={cls} data-cursor="hover">
      {content}
    </button>
  );
}

/* ---------- Eyebrow pill ---------- */
export function Eyebrow({ children, light, className }: { children: ReactNode; light?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em]",
        light ? "border-paper/25 text-paper/80" : "border-ink/20 text-steel",
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-signal" />
      {children}
    </span>
  );
}

/* ---------- Reveal helpers ---------- */
export function Reveal({
  children,
  delay = 0,
  y = 40,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Headline that slides up line by line out of a mask */
export function Lines({
  lines,
  className,
  delay = 0,
}: {
  lines: ReactNode[];
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  return (
    <div ref={ref} className={className}>
      {lines.map((l, i) => (
        <div key={i} className="overflow-hidden pb-[0.08em]">
          <motion.div
            initial={{ y: "110%" }}
            animate={inView ? { y: 0 } : {}}
            transition={{ duration: 1.05, delay: delay + i * 0.1, ease: [0.2, 0.75, 0.15, 1] }}
          >
            {l}
          </motion.div>
        </div>
      ))}
    </div>
  );
}

/* ---------- Text on a circle ---------- */
export function CircleText({
  text,
  size = 180,
  className,
  fontSize = 11,
}: {
  text: string;
  size?: number;
  className?: string;
  fontSize?: number;
}) {
  const id = useRef(`c${Math.random().toString(36).slice(2, 8)}`).current;
  const r = size / 2 - fontSize - 4;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className={className} aria-hidden>
      <defs>
        <path id={id} d={`M ${size / 2},${size / 2} m -${r},0 a ${r},${r} 0 1,1 ${r * 2},0 a ${r},${r} 0 1,1 -${r * 2},0`} />
      </defs>
      <text fill="currentColor" style={{ fontSize, letterSpacing: "0.22em", fontFamily: "var(--font-mono)", textTransform: "uppercase" }}>
        <textPath href={`#${id}`}>{text}</textPath>
      </text>
    </svg>
  );
}

/* ---------- Counter ---------- */
export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.8, ease: "easeOut", onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {v}
      {suffix}
    </span>
  );
}

/* ---------- Custom circular cursor ---------- */
export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 380, damping: 32, mass: 0.4 });
  const [big, setBig] = useState(false);
  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement | null;
      setBig(!!t?.closest?.("[data-cursor], a, button, input, textarea, select"));
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);
  return (
    <motion.div className="cursor-ring" style={{ x: sx, y: sy }}>
      <motion.div
        className="-ml-3 -mt-3 h-6 w-6 rounded-full bg-white"
        animate={{ scale: big ? 2.4 : 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
      />
    </motion.div>
  );
}

/* ---------- Magnetic wrapper ---------- */
export function Magnetic({ children, strength = 0.3, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });
  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: sx, y: sy }}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
