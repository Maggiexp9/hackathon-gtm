import { FadeIn } from "@/components/fade-in";

export function Closing() {
  return (
    <section className="relative px-6 py-32 md:py-40 editorial-gradient overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--background)_70%)]" />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <FadeIn>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal text-foreground leading-[1.15] text-balance">
            People rarely remember software.
          </h2>
          <p className="mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal text-muted-foreground leading-[1.15] text-balance">
            They remember how someone made them feel.
          </p>
        </FadeIn>

        <FadeIn delay={200}>
          <p className="mt-10 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-xl mx-auto text-balance">
            The future of communication is not more automation. It is better
            communication.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
