import type { Metadata } from "next";

import { Badge } from "@/components/ui/badge";
import { personalInfo } from "@/data/personal";
import { skillCategories } from "@/data/skills";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Raheel Aftab: Senior Full-Stack Developer with 8+ years of experience across Angular, React, Next.js, ASP.NET Core, SQL Server, and Azure.",
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
};

const journey = [
  "Built enterprise web applications using C#, ASP.NET Core, .NET MVC, and SQL Server.",
  "Delivered Angular and React front ends integrated with ASP.NET Core REST APIs.",
  "Migrated legacy ASP.NET MVC applications to .NET Core and React to improve maintainability.",
  "Automated CI/CD pipelines with Azure DevOps, led code reviews, and mentored junior developers.",
];

export default function AboutPage() {
  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">About</h1>
        <p className="max-w-3xl text-muted-foreground">{personalInfo.intro}</p>
        <p className="max-w-3xl text-muted-foreground">
          I focus on building maintainable full-stack applications—from Angular,
          React, and Next.js interfaces to ASP.NET Core APIs, relational and
          NoSQL data layers, and automated Azure cloud deployments.
        </p>
        <p className="text-sm text-muted-foreground">
          {personalInfo.education}
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">
          Career Journey
        </h2>
        <ol className="space-y-3">
          {journey.map((item, index) => (
            <li key={item} className="rounded-lg border p-4 text-sm">
              <span className="mr-2 font-semibold text-muted-foreground">
                {index + 1}.
              </span>
              {item}
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Core Stack</h2>
        <div className="flex flex-wrap gap-2">
          {skillCategories
            .flatMap((group) => group.items)
            .map((skill) => (
              <Badge key={skill} variant="secondary">
                {skill}
              </Badge>
            ))}
        </div>
      </section>
    </div>
  );
}
