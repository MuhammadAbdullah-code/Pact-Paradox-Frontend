"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { ActionLink } from "./action";
import { imgSrc } from "@/lib/img";
import slide1Data from "@/assets/hero-slide-1.jpg";
import slide2Data from "@/assets/hero-slide-2.jpg";
import slide3Data from "@/assets/hero-slide-3.jpg";

const slide1 = imgSrc(slide1Data);
const slide2 = imgSrc(slide2Data);
const slide3 = imgSrc(slide3Data);

type Slide = {
  image: string;
  eyebrow: string;
  lead: string;
  headStart: string;
  typed: string;
  headEnd: string;
  primary: { label: string; to: string };
  secondary: { label: string; to: string };
};

const slides: Slide[] = [
  {
    image: slide1,
    eyebrow: "Premier growth partner since 2014",
    headStart: "Marketing that moves ",
    typed: "revenue",
    headEnd: ", not vanity metrics.",
    lead: "Search, paid media, brand and build under one accountable roof. We forecast it, ship it and prove it — every quarter.",
    primary: { label: "Book free consultation", to: "/contact" },
    secondary: { label: "See the results", to: "/case-studies" },
  },
  {
    image: slide2,
    eyebrow: "Performance, measured properly",
    headStart: "Every pound tracked to ",
    typed: "contribution margin",
    headEnd: ".",
    lead: "Server-side measurement, incrementality testing and forecasting models that tell you what to spend next — before you spend it.",
    primary: { label: "Explore services", to: "/services" },
    secondary: { label: "View pricing", to: "/pricing" },
  },
  {
    image: slide3,
    eyebrow: "Senior strategists, always",
    headStart: "A growth team that ",
    typed: "earns its retainer",
    headEnd: " weekly.",
    lead: "The strategists who pitch you run the work. Flat fees, no cut of media spend, and you own every account from day one.",
    primary: { label: "Meet the team", to: "/about" },
    secondary: { label: "Read case studies", to: "/case-studies" },
  },
];

const DURATION = 5000;

function Typewriter({ text, active }: { text: string; active: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) {
      setCount(0);
      return;
    }
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setCount(i);
      if (i >= text.length) window.clearInterval(id);
    }, 55);
    return () => window.clearInterval(id);
  }, [text, active]);

  return (
    <span className="text-gradient-brand">
      {text.slice(0, active ? count : text.length)}
      {active ? <span className="caret" aria-hidden="true" /> : null}
    </span>
  );
}

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<number | null>(null);

  const go = useCallback((next: number) => {
    setIndex(((next % slides.length) + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    timer.current = window.setTimeout(() => go(index + 1), DURATION);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [index, paused, go]);

  return (
    <section
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink text-white"
      aria-roledescription="carousel"
      aria-label="Pact Paradox highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((s, i) => (
        <div
          key={s.image}
          className={cn(
            "absolute inset-0 transition-opacity duration-[1200ms] ease-out",
            i === index ? "opacity-100" : "opacity-0",
          )}
          aria-hidden={i !== index}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={s.image}
            alt=""
            width={1920}
            height={1080}
            loading={i === 0 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : "low"}
            className={cn(
              "h-full w-full object-cover transition-transform duration-[7000ms] ease-out will-change-transform",
              i === index ? "scale-110" : "scale-100",
            )}
          />
          <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_15%_20%,transparent,oklch(0.11_0.004_285/0.75))]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.11_0.004_285/0.94)] via-[oklch(0.11_0.004_285/0.7)] to-[oklch(0.11_0.004_285/0.35)]" />
        </div>
      ))}

      <div className="pointer-events-none absolute inset-0 grid-lines opacity-[0.1]" />
      <div className="pointer-events-none absolute -left-24 top-24 h-[30rem] w-[30rem] rounded-full bg-primary/25 blur-[140px] aurora" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-[24rem] w-[24rem] rounded-full bg-primary/15 blur-[140px] float-slow" />

      <div className="container-x relative w-full pb-28 pt-36 sm:pb-32 lg:pt-40">
        {slides.map((s, i) =>
          i === index ? (
            <div key={s.eyebrow} className="max-w-3xl">
              <span className="fade-up inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white/80 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {s.eyebrow}
              </span>
              <h1
                className="fade-up mt-7 text-balance font-display text-[2.5rem] font-bold leading-[1.03] sm:text-6xl lg:text-[4.5rem]"
                style={{ animationDelay: "80ms" }}
              >
                {s.headStart}
                <Typewriter text={s.typed} active />
                {s.headEnd}
              </h1>
              <p className="fade-up mt-7 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg" style={{ animationDelay: "220ms" }}>
                {s.lead}
              </p>
              <div className="fade-up mt-10 flex flex-wrap gap-3" style={{ animationDelay: "320ms" }}>
                <ActionLink href={s.primary.to} size="lg">
                  {s.primary.label} <ArrowRight className="h-4 w-4" />
                </ActionLink>
                <ActionLink href={s.secondary.to} size="lg" variant="ghostLight">
                  <Play className="h-4 w-4" /> {s.secondary.label}
                </ActionLink>
              </div>
            </div>
          ) : null,
        )}

        <div className="mt-14 flex flex-wrap items-center gap-5">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous slide"
              className="grid h-12 w-12 place-items-center rounded-full border border-white/20 bg-white/5 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary/20"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next slide"
              className="grid h-12 w-12 place-items-center rounded-full border border-white/20 bg-white/5 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary/20"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          <div className="flex items-center gap-3">
            {slides.map((s, i) => (
              <button
                key={s.image}
                type="button"
                onClick={() => go(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-500",
                  i === index ? "w-12 bg-gradient-brand" : "w-6 bg-white/25 hover:bg-white/50",
                )}
              />
            ))}
            <span className="ml-2 text-xs font-semibold tracking-[0.2em] text-white/45">
              0{index + 1} / 0{slides.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
