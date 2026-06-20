import { FadeIn } from "@/components/fade-in";
import { featuredEmail } from "@/lib/data";

export function FeaturedEmail() {
  const lines = featuredEmail.split("\n");

  return (
    <section id="featured" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-3xl">
        <FadeIn>
          <div className="text-center mb-12">
            <p className="text-sm font-medium tracking-widest uppercase text-warm mb-3">
              Featured Email
            </p>
            <h2 className="text-3xl sm:text-4xl font-normal text-foreground">
              Partnership Outreach Email
            </h2>
          </div>
        </FadeIn>

        <FadeIn delay={150}>
          <div className="relative rounded-2xl border border-border/60 bg-card shadow-[0_20px_60px_-20px_oklch(0.22_0.02_55_/_0.1)] overflow-hidden">
            <div className="flex items-center gap-2 border-b border-border/50 bg-secondary/50 px-5 py-3">
              <div className="flex gap-1.5">
                <div className="size-2.5 rounded-full bg-border" />
                <div className="size-2.5 rounded-full bg-border" />
                <div className="size-2.5 rounded-full bg-border" />
              </div>
              <span className="ml-2 text-xs text-muted-foreground">
                New Message
              </span>
            </div>

            <div className="px-6 sm:px-8 py-6 sm:py-8">
              <div className="mb-6 pb-4 border-b border-border/40">
                <p className="text-sm text-muted-foreground">
                  <span className="text-foreground/60">To:</span> sarah@company.com
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  <span className="text-foreground/60">Subject:</span>{" "}
                  Community-led growth — quick intro
                </p>
              </div>

              <div className="font-mono text-sm sm:text-[0.9375rem] leading-[1.85] text-foreground/85">
                {lines.map((line, i) => (
                  <p key={i} className={line === "" ? "h-5" : ""}>
                    {line || "\u00A0"}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
