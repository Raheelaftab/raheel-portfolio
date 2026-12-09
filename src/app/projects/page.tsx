import type { Metadata } from "next";

import { ProjectsGrid } from "@/components/section/projects-grid";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Full-stack project case studies built with Next.js, TypeScript, .NET, ASP.NET Core, PostgreSQL, and SQL Server.",
  alternates: {
    canonical: `${siteConfig.url}/projects`,
  },
};

export default function ProjectsPage() {
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Projects
        </h1>
        <p className="max-w-3xl text-muted-foreground">
          Selected full-stack projects covering architecture, technical
          decisions, and lessons learned.
        </p>
      </section>
      <ProjectsGrid />
    </div>
  );
}
