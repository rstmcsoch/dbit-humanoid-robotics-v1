import { useState } from "react";
import { Cursor, useSmoothScroll } from "./components/ui";
import Preloader from "./components/Preloader";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import { Manifesto, Marquee, Unbox } from "./components/sections1";
import { Anatomy, Metrics, Models } from "./components/sections2";
import { Field, Life, Research } from "./components/sections3";
import { Contact, Dypol, Faq, Principles, Roadmap, Team } from "./components/sections4";

export default function App() {
  const [ready, setReady] = useState(false);
  useSmoothScroll();

  return (
    <>
      <div className="grain-overlay" aria-hidden />
      <Cursor />
      <Preloader onDone={() => setReady(true)} />
      <Nav />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <Manifesto />
        <Unbox />
        <Models />
        <Anatomy />
        <Metrics />
        <Field />
        <Research />
        <Life />
        <Roadmap />
        <Team />
        <Principles />
        <Dypol />
        <Faq />
        <Contact />
      </main>
    </>
  );
}
