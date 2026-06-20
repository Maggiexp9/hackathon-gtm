import { Categories } from "@/components/categories";
import { Closing } from "@/components/closing";
import { FeaturedEmail } from "@/components/featured-email";
import { Footer } from "@/components/footer";
import { HallOfShame } from "@/components/hall-of-shame";
import { Hero } from "@/components/hero";
import { Principles } from "@/components/principles";
import { WhyEmailWorks } from "@/components/why-email-works";
import { WhyEmailsMatter } from "@/components/why-emails-matter";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <WhyEmailsMatter />
      <Categories />
      <FeaturedEmail />
      <WhyEmailWorks />
      <HallOfShame />
      <Principles />
      <Closing />
      <Footer />
    </main>
  );
}
