import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { navLinks } from "../data";
import { Pill, scrollToHash, CircleText } from "./ui";
import { cn } from "../utils/cn";

export function Logo({ light, className }: { light?: boolean; className?: string }) {
  return (
    <a
      href="#top"
      onClick={(e) => {
        e.preventDefault();
        scrollToHash("#top");
      }}
      className={cn("flex items-center gap-2.5", className)}
      data-cursor="hover"
      aria-label="DBIT home"
    >
      <span className={cn("relative grid h-9 w-9 place-items-center rounded-full", light ? "bg-paper text-ink" : "bg-ink text-paper")}>
        <span className="h-3 w-3 rounded-full border-[2.5px] border-current" />
        <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-signal" />
      </span>
      <span className="text-lg font-bold tracking-[-0.04em]">DBIT</span>
    </a>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 600 && !open);
    setScrolled(y > 60);
  });
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        className="fixed left-0 right-0 top-4 z-[80] flex justify-center px-4"
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.5, ease: [0.3, 0.7, 0.2, 1] }}
      >
        <nav
          className={cn(
            "flex w-full max-w-5xl items-center justify-between rounded-full border py-2 pl-2.5 pr-2 transition-all duration-500",
            scrolled
              ? "border-ink/10 bg-paper/80 shadow-[0_10px_40px_-18px_rgba(0,0,0,.35)] backdrop-blur-xl"
              : "border-transparent bg-transparent"
          )}
        >
          <Logo />
          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.slice(0, 5).map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  data-cursor="hover"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToHash(l.href);
                  }}
                  className="rounded-full px-4 py-2 text-sm font-medium text-steel transition-colors hover:bg-ink hover:text-paper"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <Pill href="#join" className="hidden sm:inline-flex">
              Join waitlist
            </Pill>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label="Menu"
              data-cursor="hover"
              className="relative grid h-11 w-11 place-items-center rounded-full bg-ink text-paper"
            >
              <span className={cn("absolute h-[1.5px] w-4 bg-current transition-all duration-300", open ? "rotate-45" : "-translate-y-[3px]")} />
              <span className={cn("absolute h-[1.5px] w-4 bg-current transition-all duration-300", open ? "-rotate-45" : "translate-y-[3px]")} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            className="fixed inset-0 z-[70] overflow-hidden bg-ink text-paper grain grain-light"
            initial={{ clipPath: "circle(0px at calc(100% - 2.6rem) 2.9rem)" }}
            animate={{ clipPath: "circle(160vmax at calc(100% - 2.6rem) 2.9rem)" }}
            exit={{ clipPath: "circle(0px at calc(100% - 2.6rem) 2.9rem)" }}
            transition={{ duration: 0.95, ease: [0.7, 0, 0.2, 1] }}
          >
            <div className="absolute -bottom-40 -left-40 hidden opacity-20 md:block">
              <CircleText text="DBIT · HUMANOID ROBOTICS · DYPOL LABS · " size={520} className="spin-slower text-paper" fontSize={14} />
            </div>
            <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-center px-8">
              <ul className="space-y-1">
                {navLinks.map((l, i) => (
                  <li key={l.href} className="overflow-hidden">
                    <motion.a
                      href={l.href}
                      data-cursor="hover"
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{ delay: 0.35 + i * 0.07, duration: 0.8, ease: [0.2, 0.75, 0.15, 1] }}
                      onClick={(e) => {
                        e.preventDefault();
                        setOpen(false);
                        setTimeout(() => scrollToHash(l.href), 700);
                      }}
                      className="group flex items-baseline gap-5 text-[clamp(2.4rem,7vw,5.5rem)] font-semibold leading-[1.05] tracking-[-0.04em]"
                    >
                      <span className="font-mono text-xs tracking-widest text-paper/40">0{i + 1}</span>
                      <span className="transition-all duration-500 group-hover:translate-x-4 group-hover:italic group-hover:font-serif group-hover:font-normal">
                        {l.label}
                      </span>
                    </motion.a>
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Pill variant="light" href="#join" onClick={() => setOpen(false)}>
                  Join the waitlist
                </Pill>
                <span className="rounded-full border border-paper/25 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.15em] text-paper/70">
                  A DYPOL LABS company
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
