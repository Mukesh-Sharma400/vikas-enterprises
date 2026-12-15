import { galleryPage } from "@/app/data/pages";
import { BaseLayout } from "@/app/components/BaseLayout";
import { WorkInProgress } from "@/app/sections/WorkInProgress";

export const metadata = {
  title: galleryPage.title,
  description: galleryPage.metaDescription,
  alternates: { canonical: "/gallery" },
};

export default function Gallery() {
  return (
    <BaseLayout>
      <WorkInProgress />
    </BaseLayout>
  );
}
