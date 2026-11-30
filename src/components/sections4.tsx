import { useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { divisions, faqs, navLinks, principles, roadmap, team } from "../data";
import { CircleText, Eyebrow, Lines, Magnetic, Pill, Reveal, scrollToHash } from "./ui";
import { Logo } from "./Nav";
import { cn } from "../utils/cn";

/* ===================== Roadmap ===================== */
export function Roadmap() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "end 0.7"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const top = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-paper py-28 md:py-44">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <Eyebrow>Roadmap</Eyebrow>
          <Lines
            className="mt-6 text-[clamp(2.6rem,6.4vw,5.8rem)] font-semibold leading-[0.95] tracking-[-0.05em]"
            lines={["From a bench", <span key="f" className="font-serif font-normal italic">to a front door.</span>]}
          />
        </div>

        <div className="relative mt-24">
          <div className="absolute bottom-0 left-5 top-0 w-[3px] -translate-x-1/2 rounded-full bg-ink/10 md:left-1/2" />
          <motion.div style={{ scaleY }} className="absolute bottom-0 left-5 top-0 w-[3px] origin-top -translate-x-1/2 rounded-full bg-ink md:left-1/2" />
          <motion.span style={{ top }} className="absolute left-5 z-10 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal md:left-1/2" />

          <div className="space-y-24 md:space-y-36">
            {roadmap.map((r, i) => {
              const left = i % 2 === 0;
              return (
                <div key={r.y} className="relative grid items-center md:grid-cols-2">
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-30% 0px" }}
                    transition={{ type: "spring", stiffness: 200, damping: 14 }}
                    className="absolute left-5 top-1/2 z-[5] h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-ink bg-paper md:left-1/2"
                  />
                  <div className={cn("pl-14 md:pl-0", left ? "md:pr-24 md:text-right" : "md:order-2 md:pl-24")}>
                    <Reveal>
                      <div className="text-[clamp(4rem,10vw,8.5rem)] font-bold leading-[0.85] tracking-[-0.07em] text-outline text-ink/70">{r.y}</div>
                      <h4 className="mt-4 text-2xl font-semibold tracking-[-0.03em]">{r.t}</h4>
                      <p className={cn("mt-2 max-w-md text-[15px] leading-relaxed text-steel", left && "md:ml-auto")}>{r.d}</p>
                    </Reveal>
                  </div>
                  <div className={cn("hidden md:block", left ? "" : "md:order-1")} />
                </div>
              );
            })}
          </div>
        </div>
        <p className="mt-24 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-ash">Planned milestones · subject to testing and certification</p>
      </div>
    </section>
  );
}

/* ===================== Team: circular portraits ===================== */
function Member({ m, i }: { m: (typeof team)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const dir = i % 2 ? 1 : -1;
  const amt = 30 + (i % 3) * 22;
  const y = useTransform(scrollYProgress, [0, 1], [amt * dir, -amt * dir]);
  const lg = m.size === "lg";
  return (
    <motion.div ref={ref} style={{ y }} className={cn("group text-center", i % 2 ? "md:mt-24" : "md:mt-0")}>
      <div className={cn("relative mx-auto", lg ? "h-60 w-60 md:h-72 md:w-72" : "h-48 w-48 md:h-60 md:w-60")}>
        <div className="spin-slow absolute -inset-3 rounded-full border border-dashed border-ink/30 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <motion.div
          initial={{ clipPath: "circle(0% at 50% 50%)" }}
          whileInView={{ clipPath: "circle(71% at 50% 50%)" }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1.3, ease: [0.7, 0, 0.2, 1] }}
          className="h-full w-full overflow-hidden rounded-full bg-fog"
        >
          <img src={m.image} alt={m.name} className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0" />
        </motion.div>
      </div>
      <h4 className="mt-5 text-lg font-semibold tracking-[-0.03em]">{m.name}</h4>
      <p className="text-sm text-steel">{m.role}</p>
      <p className="mx-auto mt-2 inline-block rounded-full border border-ink/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ash">{m.years}</p>
    </motion.div>
  );
}

export function Team() {
  return (
    <section id="team" className="relative overflow-hidden bg-bone py-28 grain md:py-44">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow>People</Eyebrow>
            <Lines
              className="mt-6 text-[clamp(2.6rem,6.4vw,5.8rem)] font-semibold leading-[0.95] tracking-[-0.05em]"
              lines={["Built by engineers", <span key="g" className="font-serif font-normal italic">who've shipped hardware.</span>]}
            />
          </div>
          <Reveal>
            <p className="max-w-sm text-[15px] leading-relaxed text-steel">
              Senior mechanical, controls, learning and safety engineers, working in one lab inside DYPOL LABS. Most of them have taken a robot from a sketch to a customer before.
            </p>
          </Reveal>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {["Mechanical", "Controls", "Robot learning", "Tactile sensing", "Safety", "Industrial design"].map((t) => (
            <span key={t} className="rounded-full border border-ink/25 px-4 py-1.5 text-sm text-steel">{t}</span>
          ))}
        </div>
        <div className="mt-20 grid grid-cols-1 justify-items-center gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m, i) => (
            <Member key={m.name} m={m} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===================== Principles: pills that open ===================== */
export function Principles() {
  const [on, setOn] = useState(0);
  return (
    <section className="relative overflow-hidden bg-ink py-28 text-paper grain grain-light md:py-44">
      <div className="mx-auto max-w-7xl px-6">
        <Eyebrow light>How we build</Eyebrow>
        <Lines
          className="mt-6 text-[clamp(2.6rem,6.4vw,5.8rem)] font-semibold leading-[0.95] tracking-[-0.05em]"
          lines={["Four promises", <span key="h" className="font-serif font-normal italic">we won't trade away.</span>]}
        />
        <div className="mt-16 flex flex-col gap-3 md:h-[31rem] md:flex-row">
          {principles.map((p, i) => {
            const open = on === i;
            return (
              <button
                key={p.t}
                onMouseEnter={() => setOn(i)}
                onClick={() => setOn(i)}
                data-cursor="hover"
                style={{ "--g": open ? 4.2 : 1 } as CSSProperties}
                className={cn(
                  "relative overflow-hidden rounded-[2.6rem] border text-left transition-all duration-[800ms] ease-[cubic-bezier(.7,0,.2,1)] md:rounded-full md:[flex:var(--g)_1_0%]",
                  open ? "h-80 border-paper bg-paper text-ink md:h-auto" : "h-24 border-paper/25 bg-transparent text-paper hover:bg-paper/10 md:h-auto"
                )}
              >
                <span className={cn("absolute left-5 top-5 grid h-11 w-11 place-items-center rounded-full font-mono text-xs transition-colors md:left-1/2 md:-translate-x-1/2", open ? "bg-ink text-paper" : "bg-paper/15 text-paper")}>
                  0{i + 1}
                </span>
                {/* collapsed title (vertical on desktop) */}
                <span
                  className={cn(
                    "absolute left-[4.7rem] top-8 whitespace-nowrap text-lg font-semibold tracking-tight transition-opacity duration-300 md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:[writing-mode:vertical-rl] md:rotate-180 md:text-xl",
                    open ? "opacity-0" : "opacity-100 delay-300"
                  )}
                >
                  {p.t}
                </span>
                {/* open content */}
                <div
                  className={cn(
                    "absolute inset-x-0 bottom-0 px-7 pb-8 transition-all duration-700 md:inset-y-0 md:flex md:flex-col md:items-center md:justify-center md:px-24 md:pb-0 md:pt-14 md:text-center",
                    open ? "translate-y-0 opacity-100 delay-300" : "pointer-events-none translate-y-6 opacity-0"
                  )}
                >
                  <h4 className="text-3xl font-semibold leading-none tracking-[-0.04em] md:text-4xl">{p.t}</h4>
                  <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-steel md:min-w-[18rem]">{p.d}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ===================== DYPOL LABS ===================== */
export function Dypol() {
  const planets = divisions;
  return (
    <section id="dypol" className="relative overflow-hidden bg-paper py-28 md:py-44">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        <div>
          <Eyebrow>The parent lab</Eyebrow>
          <Lines
            className="mt-6 text-[clamp(2.6rem,6vw,5.4rem)] font-semibold leading-[0.95] tracking-[-0.05em]"
            lines={["DBIT is made", <span key="i" className="font-serif font-normal italic">inside DYPOL LABS.</span>]}
          />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-steel">
              DYPOL LABS is the research company behind DBIT. It funds the work, hosts the labs, and sits beside sister teams in materials, edge compute and energy, so a humanoid isn't assembled from parts bought off a shelf but thought through as one machine.
            </p>
            <ul className="mt-8 space-y-2">
              {[
                ["Research & engineering", "DYPOL LABS"],
                ["Labs & test facilities", "DYPOL LABS"],
                ["Funding & stewardship", "DYPOL LABS"],
              ].map(([k, v]) => (
                <li key={k} className="flex items-center justify-between rounded-full border border-ink/20 py-3 pl-6 pr-3 text-sm">
                  <span className="text-steel">{k}</span>
                  <span className="rounded-full bg-ink px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-paper">{v}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* orbit */}
        <Reveal>
          <div className="relative mx-auto aspect-square w-[min(88vw,540px)]">
            <div className="absolute inset-0 rounded-full border border-ink/15" />
            <div className="absolute inset-[16%] rounded-full border border-ink/15" />
            <div className="absolute inset-[32%] rounded-full border border-ink/15" />
            <div className="spin-slower absolute inset-0">
              {planets.map((d, i) => {
                const ang = (360 / planets.length) * i;
                const r = i % 2 ? 34 : 50;
                const rad = (ang * Math.PI) / 180;
                const left = 50 + (i % 2 ? 34 : 50) * Math.cos(rad - Math.PI / 2);
                const top = 50 + r * Math.sin(rad - Math.PI / 2);
                return (
                  <div key={d.n} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${left}%`, top: `${top}%` }}>
                    <div style={{ animation: "spin-slow 60s linear infinite reverse" }}>
                      <div
                        className={cn(
                          "grid place-items-center rounded-full text-center",
                          d.us ? "h-24 w-24 bg-ink text-paper md:h-28 md:w-28" : "h-[4.6rem] w-[4.6rem] border border-ink/30 bg-paper md:h-20 md:w-20"
                        )}
                      >
                        <div>
                          <div className={cn("font-semibold tracking-tight", d.us ? "text-lg" : "text-[13px]")}>{d.n}</div>
                          <div className={cn("font-mono text-[8px] uppercase leading-tight tracking-[0.08em]", d.us ? "text-paper/60" : "text-ash")}>{d.d}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="absolute inset-[34%] grid place-items-center rounded-full bg-graphite text-center text-paper grain grain-light">
              <div className="relative z-10">
                <div className="text-xl font-bold leading-none tracking-[-0.04em] md:text-2xl">DYPOL</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/60">Labs</div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ===================== FAQ ===================== */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="relative bg-bone py-28 grain md:py-44">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Eyebrow>Questions</Eyebrow>
          <Lines
            className="mt-6 text-[clamp(2.4rem,5vw,4.4rem)] font-semibold leading-[0.97] tracking-[-0.05em]"
            lines={["Straight", <span key="j" className="font-serif font-normal italic">answers.</span>]}
          />
        </div>
        <div className="space-y-2.5">
          {faqs.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q} className={cn("rounded-[2.2rem] border transition-colors duration-500", on ? "border-ink bg-paper" : "border-ink/20 hover:border-ink/50")}>
                <button onClick={() => setOpen(on ? null : i)} data-cursor="hover" className="flex w-full items-center justify-between gap-4 py-3 pl-7 pr-3 text-left">
                  <span className="text-[15px] font-medium tracking-tight md:text-lg">{f.q}</span>
                  <span className={cn("relative grid h-11 w-11 shrink-0 place-items-center rounded-full transition-colors duration-500", on ? "bg-ink text-paper" : "bg-paper text-ink")}>
                    <span className="absolute h-[1.5px] w-3.5 bg-current" />
                    <span className={cn("absolute h-[1.5px] w-3.5 bg-current transition-transform duration-500", on ? "rotate-0" : "rotate-90")} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.3, 0.7, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl px-7 pb-7 text-[15px] leading-relaxed text-steel">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ===================== Contact + Footer ===================== */
const interests = ["Early adopter", "Care provider", "Business", "Research partner"];

export function Contact() {
  const [pick, setPick] = useState(0);
  const [sent, setSent] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);

  return (
    <section id="join" className="relative -mt-1 overflow-hidden rounded-t-[50%_5rem] bg-ink pt-32 text-paper grain grain-light md:pt-48">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Eyebrow light>Waitlist</Eyebrow>
          <Lines
            className="mt-6 text-[clamp(2.8rem,7.4vw,7rem)] font-semibold leading-[0.92] tracking-[-0.055em]"
            lines={["Be there for", <span key="k" className="font-serif font-normal italic">its first step.</span>]}
          />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-paper/65">
              Tell us who you are and what you'd want a robot to do. We write a few times a year, only when there's something real to show.
            </p>
          </Reveal>
          <Magnetic className="mt-12 hidden w-fit lg:block">
            <button
              onClick={() => nameRef.current?.focus()}
              data-cursor="hover"
              className="relative grid h-44 w-44 place-items-center rounded-full bg-paper text-ink"
            >
              <CircleText text="Join the waitlist · Join the waitlist · " size={176} className="spin-slow absolute" fontSize={11} />
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none"><path d="M8 22L22 8M22 8H11M22 8V19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </Magnetic>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            {!sent ? (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-3"
              >
                <input ref={nameRef} required placeholder="Your name" className="w-full rounded-full border border-paper/25 bg-transparent px-7 py-4 text-[15px] outline-none transition-colors placeholder:text-paper/40 focus:border-paper" />
                <input required type="email" placeholder="Email address" className="w-full rounded-full border border-paper/25 bg-transparent px-7 py-4 text-[15px] outline-none transition-colors placeholder:text-paper/40 focus:border-paper" />
                <div className="flex flex-wrap gap-2 py-2">
                  {interests.map((t, i) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setPick(i)}
                      data-cursor="hover"
                      className={cn("rounded-full border px-5 py-2.5 text-sm transition-colors duration-300", pick === i ? "border-paper bg-paper text-ink" : "border-paper/25 text-paper/75 hover:border-paper/60")}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <input placeholder="What would you want it to do? (optional)" className="w-full rounded-full border border-paper/25 bg-transparent px-7 py-4 text-[15px] outline-none transition-colors placeholder:text-paper/40 focus:border-paper" />
                <div className="pt-3">
                  <Pill type="submit" variant="light">Request early access</Pill>
                </div>
              </motion.form>
            ) : (
              <motion.div key="ok" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="grid place-items-center py-10 text-center">
                <div className="grid h-52 w-52 place-items-center rounded-full bg-paper p-8 text-ink">
                  <div>
                    <svg className="mx-auto" width="34" height="34" viewBox="0 0 34 34" fill="none"><path d="M7 17.5L14 24.5L27 10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    <p className="mt-3 text-lg font-semibold leading-tight tracking-tight">You're on the list.</p>
                  </div>
                </div>
                <p className="mt-6 max-w-xs text-sm text-paper/60">Thank you. A human at DYPOL LABS will write to you when there's something worth showing.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <Footer />
    </section>
  );
}

function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["35%", "0%"]);
  return (
    <footer ref={ref} className="relative mt-32 md:mt-44">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-10 border-t border-paper/15 pt-12 md:flex-row">
          <div className="max-w-xs">
            <Logo light />
            <p className="mt-5 text-sm leading-relaxed text-paper/55">Humanoid robots that help with daily work. Researched, designed and built by DBIT, a company of DYPOL LABS.</p>
          </div>
          <div className="flex flex-wrap gap-2 md:max-w-lg md:justify-end">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                data-cursor="hover"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToHash(l.href);
                }}
                className="rounded-full border border-paper/25 px-5 py-2.5 text-sm text-paper/80 transition-colors hover:bg-paper hover:text-ink"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                scrollToHash("#top");
              }}
              aria-label="Back to top"
              data-cursor="hover"
              className="grid h-11 w-11 place-items-center rounded-full bg-paper text-ink transition-transform hover:-translate-y-1"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 12V2M7 2L2.5 6.5M7 2L11.5 6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/45 md:flex-row">
          <span>© 2026 DBIT. A DYPOL LABS company.</span>
          <span>Research, design & engineering credit — DYPOL LABS</span>
        </div>
      </div>

      <div className="mt-10 h-[22vw] overflow-hidden">
        <motion.div style={{ y }} className="select-none text-center text-[34vw] font-bold leading-[0.78] tracking-[-0.08em] text-paper/[0.09]">
          DBIT
        </motion.div>
      </div>
    </footer>
  );
}
