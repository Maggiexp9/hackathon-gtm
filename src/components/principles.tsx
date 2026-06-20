import { FadeIn } from "@/components/fade-in";
import { principles } from "@/lib/data";

export function Principles() {
  return (
    <section className="px-6 py-24 md:py-32 bg-secondary/40">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-foreground">
              Human Communication Principles
            </h2>
            <p className="mt-4 text-muted-foreground text-lg max-w-lg mx-auto">
              Timeless guidelines for writing that connects, not just converts.
            </p>
          </div>
        </FadeIn>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((principle, index) => (
            <FadeIn key={principle.title} delay={index * 70}>
              <div className="group h-full rounded-2xl border border-border/50 bg-card p-7 transition-all duration-300 hover:border-warm/20">
                <div className="flex items-start gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-warm/10 text-sm font-medium text-warm tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-lg font-medium text-foreground capitalize">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {principle.description}
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
