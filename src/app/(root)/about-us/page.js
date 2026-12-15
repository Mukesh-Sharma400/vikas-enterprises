import { aboutUsPage } from "@/app/data/pages";
import { BaseLayout } from "@/app/components/BaseLayout";
import { WorkInProgress } from "@/app/sections/WorkInProgress";

export const metadata = {
  title: aboutUsPage.title,
  description: aboutUsPage.metaDescription,
  alternates: { canonical: "/about-us" },
};

export default function AboutUs() {
  return (
    <BaseLayout>
      <WorkInProgress />
    </BaseLayout>
  );
}
