"use client";

import { FadeIn } from "@/components/fade-in";
import { Badge } from "@/components/ui/badge";
import { shameBadges, shameEmail } from "@/lib/data";
import { AlertTriangle } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function HallOfShame() {
  const ref = useRef<HTMLDivElement>(null);
  const [scoreVisible, setScoreVisible] = useState(false);
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setScoreVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!scoreVisible) return;

    const duration = 1200;
    const target = 21;
    const start = performance.now();

    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayScore(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [scoreVisible]);

  const lines = shameEmail.split("\n");

  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-3xl">
        <FadeIn>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-destructive/80 mb-3">
              <AlertTriangle className="size-4" />
              <p className="text-sm font-medium tracking-widest uppercase">
                Cautionary Tale
              </p>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-foreground">
              The Hall of Shame
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              What happens when communication forgets there&apos;s a human on
              the other side.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div
            ref={ref}
            className="relative rounded-2xl border border-destructive/20 bg-card overflow-hidden"
          >
            <div className="absolute inset-0 bg-[repeating-linear-gradient(-45deg,transparent,transparent_10px,oklch(0.55_0.18_25_/_0.02)_10px,oklch(0.55_0.18_25_/_0.02)_20px)]" />

            <div className="relative px-6 sm:px-8 py-6 sm:py-8">
              <div className="font-mono text-sm sm:text-[0.9375rem] leading-[1.85] text-muted-foreground/70 italic">
                {lines.map((line, i) => (
                  <p key={i} className={line === "" ? "h-5" : ""}>
                    {line ? `"${line}"` : "\u00A0"}
                  </p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {shameBadges.map((badge) => (
                  <Badge
                    key={badge}
                    variant="destructive"
                    className="rounded-full px-3 py-1 text-xs font-normal"
                  >
                    {badge}
                  </Badge>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-destructive/15">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Humanity Score
                  </span>
                  <span className="text-3xl font-light text-destructive tabular-nums">
                    {displayScore}
                    <span className="text-lg text-muted-foreground/50">
                      /100
                    </span>
                  </span>
                </div>
                <div className="mt-3 h-1.5 w-full rounded-full bg-secondary overflow-hidden">
                  <div
                    className="h-full rounded-full bg-destructive/60 transition-all duration-1000 ease-out"
                    style={{ width: scoreVisible ? "21%" : "0%" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
