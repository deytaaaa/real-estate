import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { FeaturedProperties } from "@/components/sections/FeaturedProperties";
import { Stats } from "@/components/sections/Stats";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTABanner } from "@/components/sections/CTABanner";
import { ScrollToTop } from "@/components/ui/ScrollToTop";

export default function Home() {
  return (
    <div className="min-h-screen p-0 m-0 flex flex-col">
      <Navbar />
      <main className="p-0 m-0">
        <Hero />

        <FeaturedProperties />
        <Stats />
        <HowItWorks />
        <Testimonials />
        <CTABanner />
      </main>
      <Footer />
      <ScrollToTop />
    </div>

  );
}


