"use client";

import { FadeIn } from "@/components/fade-in";
import { emailScores } from "@/lib/data";
import { useEffect, useRef, useState } from "react";

function ScoreBar({ score, active }: { score: number; active: boolean }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (!active) return;

    const timer = setTimeout(() => setWidth(score), 100);
    return () => clearTimeout(timer);
  }, [active, score]);

  return (
    <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
      <div
        className="h-full rounded-full bg-warm transition-all duration-1000 ease-out"
        style={{ width: active ? `${width}%` : "0%" }}
      />
    </div>
  );
}

function ScoreCard({
  label,
  score,
  explanation,
  index,
}: {
  label: string;
  score: number;
  explanation: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <FadeIn delay={index * 80}>
      <div
        ref={ref}
        className="rounded-2xl border border-border/60 bg-card p-6 transition-shadow hover:shadow-sm"
      >
        <div className="flex items-baseline justify-between mb-3">
          <h3 className="text-base font-medium text-foreground">{label}</h3>
          <span className="text-2xl font-light text-warm tabular-nums">
            {score}
          </span>
        </div>
        <ScoreBar score={score} active={active} />
        <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
          {explanation}
        </p>
      </div>
    </FadeIn>
  );
}

export function WhyEmailWorks() {
  return (
    <section className="px-6 py-24 md:py-32 bg-secondary/40">
      <div className="mx-auto max-w-5xl">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-foreground">
              Why This Email Works
            </h2>
            <p className="mt-4 text-muted-foreground text-lg max-w-lg mx-auto">
              Great emails score high on dimensions that algorithms rarely
              optimize for.
            </p>
          </div>
        </FadeIn>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {emailScores.map((item, index) => (
            <ScoreCard
              key={item.label}
              label={item.label}
              score={item.score}
              explanation={item.explanation}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
