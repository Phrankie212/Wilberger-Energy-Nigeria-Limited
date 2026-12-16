"use client";

import { useEffect, useState } from "react";

const WORDS = [
  "Unlocking",
  "Advancing",
  "Harnessing",
  "Unleashing",
  "Accelerating",
  "Transforming",
] as const;

const STATIC_TAIL = "the Value of Nigeria’s Natural Gas";
const HOLD_MS = 3000;
const TRANSITION_MS = 650;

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
        // Swap the word near mid-fade so the loop feels continuous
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
    <h1 className="animate-rise font-display max-w-6xl text-balance text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.12] tracking-tight text-text-light">
      <span className="sr-only">
        {word} {STATIC_TAIL}
      </span>
      <span className="inline" aria-hidden="true">
        <span className="relative mr-[0.28em] inline-grid overflow-hidden align-baseline">
          {/* Reserve width for the longest verb to prevent layout shift */}
          <span className="invisible col-start-1 row-start-1 font-bold whitespace-nowrap">
            Accelerating
          </span>
          <span
            key={word}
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
        <span>{STATIC_TAIL}</span>
      </span>
    </h1>
  );
}
