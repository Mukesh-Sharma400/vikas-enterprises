import { galleryPage } from "@/app/data/pages";
import { GalleryContent } from "./GalleryContent";

export const metadata = {
  title: galleryPage.title,
  description: galleryPage.metaDescription,
  alternates: { canonical: "/gallery" },
};

export default function Gallery() {
  return <GalleryContent />;
}
