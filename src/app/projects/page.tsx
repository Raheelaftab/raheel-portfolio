import type { Metadata } from "next";

import { ProjectsGrid } from "@/components/section/projects-grid";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Project case studies across frontend, full-stack, SaaS, AI, and enterprise dashboard development.",
  alternates: {
    canonical: `${siteConfig.url}/projects`,
  },
};

export default function ProjectsPage() {
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Projects</h1>
        <p className="max-w-3xl text-muted-foreground">
          Selected work across frontend-heavy products, full-stack systems, and
          enterprise delivery.
        </p>
      </section>
      <ProjectsGrid />
    </div>
  );
}
