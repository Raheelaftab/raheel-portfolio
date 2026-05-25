import type { Metadata } from "next";

import { achievements } from "@/data/experience";
import { personalInfo } from "@/data/personal";
import { skillCategories } from "@/data/skills";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume highlights for Raheel Aftab including leadership, frontend architecture impact, and full-stack delivery outcomes.",
  alternates: {
    canonical: `${siteConfig.url}/resume`,
  },
};

export default function ResumePage() {
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Resume</h1>
        <p className="max-w-3xl text-muted-foreground">
          Quick overview of experience, strengths, and impact. Download the full
          PDF resume below.
        </p>
        <a
          href="/resume.pdf"
          className="inline-block text-sm font-medium underline"
          download
        >
          Download Resume (PDF)
        </a>
      </section>

      <section className="space-y-2 rounded-lg border p-4">
        <h2 className="text-xl font-semibold">Professional Summary</h2>
        <p className="text-sm text-muted-foreground">
          {personalInfo.title} with enterprise experience across frontend
          modernization, API development, cloud deployment, and CI/CD.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Top Achievements</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          {achievements.slice(0, 5).map((item) => (
            <li key={item.metric}>{item.metric}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Strongest Skills</h2>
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
        <h2 className="text-xl font-semibold">Education & Certification</h2>
        <p className="text-sm text-muted-foreground">{personalInfo.education}</p>
        <p className="text-sm text-muted-foreground">
          Add certification details here after finalizing your credentials.
        </p>
      </section>
    </div>
  );
}
