import { Hero } from "@/app/sections/Hero";
import { ServicesMarquee } from "@/app/sections/ServicesMarquee";
import { Services } from "@/app/sections/Services";
import { Process } from "@/app/sections/Process";
import { AboutUs } from "@/app/sections/AboutUs";
import { Gallery } from "@/app/sections/Gallery";
import { CallToAction } from "@/app/sections/CallToAction";
import { BaseLayout } from "@/app/components/BaseLayout";

export const metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <BaseLayout>
      <Hero />
      <ServicesMarquee />
      <Services />
      <Process />
      <AboutUs />
      <Gallery />
      <CallToAction />
    </BaseLayout>
  );
}
