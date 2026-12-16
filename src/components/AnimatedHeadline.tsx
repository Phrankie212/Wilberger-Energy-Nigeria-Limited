"use client";

import { useEffect, useState } from "react";

const WORDS = [
  "Unlocking",
  "Advancing",
  "Harnessing",
  "Unleashing",
  "Transforming",
  "Accelerating",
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
      <span aria-hidden="true">
        <span
          key={word}
          className={`inline-block font-bold text-[#FDE92E] ${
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
        </span>{" "}
        <span>{STATIC_TAIL}</span>
      </span>
    </h1>
  );
}
