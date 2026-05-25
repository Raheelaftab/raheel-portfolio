import type { Metadata } from "next";

import { Badge } from "@/components/ui/badge";
import { personalInfo } from "@/data/personal";
import { skillCategories } from "@/data/skills";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Raheel Aftab: frontend-focused full-stack experience across React, TypeScript, ASP.NET Core, and Azure enterprise delivery.",
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
};

const journey = [
  "Started in enterprise .NET development and business-critical application delivery.",
  "Expanded into frontend architecture with React and TypeScript at scale.",
  "Led modernization efforts from legacy ASP.NET MVC to .NET Core + React.",
  "Now focused on senior frontend leadership with full-stack execution depth.",
];

export default function AboutPage() {
  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">About</h1>
        <p className="max-w-3xl text-muted-foreground">{personalInfo.intro}</p>
        <p className="max-w-3xl text-muted-foreground">
          I bring strong React and Next.js frontend expertise, backed by hands-on
          delivery in ASP.NET Core APIs, SQL databases, and Azure cloud workflows.
          I build interfaces users love while keeping systems maintainable and
          production-ready.
        </p>
        <p className="text-sm text-muted-foreground">{personalInfo.education}</p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Career Journey</h2>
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
          {skillCategories.flatMap((group) => group.items).slice(0, 14).map((skill) => (
            <Badge key={skill} variant="secondary">
              {skill}
            </Badge>
          ))}
        </div>
      </section>
    </div>
  );
}
