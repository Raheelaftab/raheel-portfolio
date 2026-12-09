import type { Metadata } from "next";

import { buttonVariants } from "@/components/ui/button";
import { experienceHighlights } from "@/data/experience";
import { personalInfo } from "@/data/personal";
import { skillCategories } from "@/data/skills";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume overview for Raheel Aftab covering full-stack experience across Angular, React, Next.js, ASP.NET Core, SQL Server, and Azure.",
  alternates: {
    canonical: `${siteConfig.url}/resume`,
  },
};

export default function ResumePage() {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Resume
        </h1>
        <p className="max-w-3xl text-muted-foreground">
          Quick overview of experience, technical skills, and delivery
          highlights. Download the full PDF resume below.
        </p>
        <div>
          <a
            href="/Raheel_Aftab_Resume.pdf"
            download
            className={buttonVariants()}
          >
            Download Resume (PDF)
          </a>
        </div>
      </section>

      <section className="space-y-2 rounded-lg border p-4">
        <h2 className="text-xl font-semibold">Professional Summary</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {personalInfo.title} with 8+ years of enterprise experience across
          Angular and React front ends, ASP.NET Core REST APIs, relational and
          NoSQL databases, and Azure DevOps CI/CD.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Experience Highlights</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
          {experienceHighlights.map((item) => (
            <li key={item.id}>{item.text}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Skills</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {skillCategories.map((group) => (
            <div key={group.category} className="rounded-lg border p-4">
              <p className="font-medium">{group.category}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {group.items.join(", ")}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-2 rounded-lg border p-4">
        <h2 className="text-xl font-semibold">Education</h2>
        <p className="text-sm text-muted-foreground">
          {personalInfo.education}
        </p>
      </section>
    </div>
  );
}
