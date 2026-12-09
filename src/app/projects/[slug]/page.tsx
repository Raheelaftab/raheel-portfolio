import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { projects } from "@/data/projects";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

type ProjectDetailsPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: `${siteConfig.url}/projects/${project.slug}`,
    },
    openGraph: {
      title: project.title,
      description: project.summary,
      url: `${siteConfig.url}/projects/${project.slug}`,
      type: "article",
    },
  };
}

export default async function ProjectDetailsPage({
  params,
}: ProjectDetailsPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div>
        <Link
          href="/projects"
          className="text-sm text-muted-foreground underline-offset-4 transition hover:text-foreground hover:underline"
        >
          ← Back to Projects
        </Link>
      </div>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {project.title}
          </h1>
          {project.status ? (
            <Badge variant="outline">{project.status}</Badge>
          ) : null}
        </div>
        <p className="max-w-3xl text-muted-foreground">{project.summary}</p>
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <Badge key={tech} variant="secondary">
              {tech}
            </Badge>
          ))}
        </div>
        {project.availabilityNote ? (
          <p className="text-sm text-muted-foreground">
            {project.availabilityNote}
          </p>
        ) : null}
      </section>

      <section className="space-y-3 rounded-lg border p-5">
        <h2 className="text-xl font-semibold">Problem</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {project.problem}
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Features</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
          {project.keyFeatures.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Architecture</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2 rounded-lg border p-4">
            <h3 className="font-semibold">Frontend</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {project.architecture.frontend}
            </p>
          </div>
          <div className="space-y-2 rounded-lg border p-4">
            <h3 className="font-semibold">Backend</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {project.architecture.backend}
            </p>
          </div>
          <div className="space-y-2 rounded-lg border p-4">
            <h3 className="font-semibold">Data</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {project.architecture.data}
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Technical Decisions</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {project.techDecisions.map((decision) => (
            <div key={decision.title} className="space-y-2 rounded-lg border p-4">
              <h3 className="font-semibold">{decision.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {decision.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3 rounded-lg border p-5">
        <h2 className="text-xl font-semibold">What I Learned</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {project.learnings}
        </p>
      </section>

      {project.github || project.liveDemo ? (
        <section className="flex flex-wrap gap-3">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className={cn(buttonVariants({ variant: "outline" }))}
            >
              View Source on GitHub
            </a>
          ) : null}
          {project.liveDemo ? (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants()}
            >
              Live Demo
            </a>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}
