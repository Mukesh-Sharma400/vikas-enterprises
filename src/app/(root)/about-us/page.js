import { aboutUsPage } from "@/app/data/pages";
import { AboutUsContent } from "./AboutUsContent";

export const metadata = {
  title: aboutUsPage.title,
  description: aboutUsPage.metaDescription,
  alternates: { canonical: "/about-us" },
};

export default function AboutUs() {
  return <AboutUsContent />;
}
