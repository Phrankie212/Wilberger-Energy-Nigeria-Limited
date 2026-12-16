"use client";

import { useEffect, useState } from "react";

const WORDS = [
  "Unlocking",
  "Harnessing",
  "Unleashing",
  "Transforming",
  "Advancing",
  "Accelerating",
  "Maximising",
] as const;

const STATIC_TAIL = "the Value of Nigeria’s Natural Gas";
const HOLD_MS = 2800;
const TRANSITION_MS = 600;

export function AnimatedHeadline() {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"in" | "out">("in");
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;

    let timeoutId: number;
    let cancelled = false;

    const tick = () => {
      timeoutId = window.setTimeout(() => {
        if (cancelled) return;
        setPhase("out");
        timeoutId = window.setTimeout(() => {
          if (cancelled) return;
          setIndex((current) => (current + 1) % WORDS.length);
          setPhase("in");
          tick();
        }, TRANSITION_MS);
      }, HOLD_MS);
    };

    tick();
    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [reduceMotion]);

  const word = WORDS[index];

  return (
    <h1 className="animate-rise font-display max-w-5xl text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.12] tracking-tight text-text-light">
      <span className="sr-only">
        {word} {STATIC_TAIL}
      </span>
      <span
        className="inline-flex max-w-full flex-wrap items-baseline gap-x-[0.28em]"
        aria-hidden="true"
      >
        <span className="relative inline-grid overflow-hidden align-baseline">
          {/* Reserve width for the longest verb to prevent layout shift */}
          <span className="invisible col-start-1 row-start-1 font-bold whitespace-nowrap">
            Accelerating
          </span>
          <span
            className={`col-start-1 row-start-1 font-bold whitespace-nowrap text-[#FDE92E] ${
              reduceMotion
                ? ""
                : phase === "in"
                  ? "hero-verb-in"
                  : "hero-verb-out"
            }`}
            style={
              reduceMotion
                ? undefined
                : { animationDuration: `${TRANSITION_MS}ms` }
            }
          >
            {word}
          </span>
        </span>
        <span className="min-w-0">{STATIC_TAIL}</span>
      </span>
    </h1>
  );
}
