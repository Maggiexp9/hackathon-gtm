import { FadeIn } from "@/components/fade-in";
import { categories } from "@/lib/data";

export function Categories() {
  return (
    <section id="categories" className="px-6 py-24 md:py-32 bg-secondary/40">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-foreground">
              Hall of Fame Categories
            </h2>
            <p className="mt-4 text-muted-foreground text-lg max-w-lg mx-auto">
              Every great email has a purpose. These are the moments where
              writing truly matters.
            </p>
          </div>
        </FadeIn>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => (
            <FadeIn key={category.title} delay={index * 60}>
              <div className="group relative h-full cursor-default rounded-2xl border border-border/50 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-warm/25 hover:shadow-[0_12px_40px_-16px_oklch(0.22_0.02_55_/_0.12)]">
                <div className="mb-4 inline-flex size-10 items-center justify-center rounded-lg bg-secondary text-foreground/70 transition-all duration-300 group-hover:bg-warm/10 group-hover:text-warm">
                  <category.icon className="size-4.5" strokeWidth={1.5} />
                </div>
                <h3 className="text-base font-medium text-foreground leading-snug">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {category.description}
                </p>
                <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-warm/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
