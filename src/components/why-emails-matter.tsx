import { FadeIn } from "@/components/fade-in";
import { whyEmailsMatter } from "@/lib/data";

export function WhyEmailsMatter() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-foreground">
              Why Great Emails Matter
            </h2>
            <p className="mt-4 text-muted-foreground text-lg max-w-lg mx-auto">
              The difference between noise and connection often comes down to a
              few well-chosen words.
            </p>
          </div>
        </FadeIn>

        <div className="grid gap-6 md:grid-cols-3">
          {whyEmailsMatter.map((item, index) => (
            <FadeIn key={item.title} delay={index * 100}>
              <div className="group relative h-full rounded-2xl border border-border/60 bg-card p-8 transition-all duration-300 hover:border-warm/30 hover:shadow-[0_8px_30px_-12px_oklch(0.62_0.12_45_/_0.15)]">
                <div className="mb-5 inline-flex size-11 items-center justify-center rounded-xl bg-secondary text-warm transition-colors group-hover:bg-warm/10">
                  <item.icon className="size-5" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-normal text-foreground">
                  {item.title}
                </h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
