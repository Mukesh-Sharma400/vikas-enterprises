import { projectsPage } from "@/app/data/pages";
import { BaseLayout } from "@/app/components/BaseLayout";
import { WorkInProgress } from "@/app/sections/WorkInProgress";

export const metadata = {
  title: projectsPage.title,
  description: projectsPage.metaDescription,
  alternates: { canonical: "/projects" },
};

export default function Projects() {
  return (
    <BaseLayout>
      <WorkInProgress />
    </BaseLayout>
  );
}
