import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-6 pt-24 pb-16 editorial-gradient grain overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--background)_70%)]" />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <p className="mb-6 text-sm font-medium tracking-widest uppercase text-warm">
          Lightfern presents
        </p>

        <h1 className="text-5xl sm:text-6xl md:text-7xl font-normal text-foreground leading-[1.05] text-balance">
          The Email Hall of Fame
        </h1>

        <p className="mt-6 text-xl sm:text-2xl text-muted-foreground font-light text-balance">
          A collection of emails people actually remember.
        </p>

        <p className="mt-8 text-base sm:text-lg text-muted-foreground/90 leading-relaxed max-w-xl mx-auto text-balance">
          In a world flooded with AI-generated content, memorable communication
          stands out. Great emails build trust, create opportunities, and
          strengthen relationships.
        </p>

        <div className="mt-10">
          <Button
            size="lg"
            className="h-12 px-8 text-base rounded-full bg-primary hover:bg-primary/90 shadow-sm"
            render={<a href="#categories" />}
          >
            Explore Great Emails
            <ArrowDown className="ml-2 size-4" />
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
        <ArrowDown className="size-5 text-muted-foreground" />
      </div>
    </section>
  );
}
