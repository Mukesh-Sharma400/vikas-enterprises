import { servicesPage } from "@/app/data/pages";
import { ServicesContent } from "./ServicesContent";

export const metadata = {
  title: servicesPage.title,
  description: servicesPage.metaDescription,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return <ServicesContent />;
}
