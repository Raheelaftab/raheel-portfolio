import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { projects } from "@/data/projects";
import { siteConfig } from "@/lib/site";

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
      <section className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {project.title}
        </h1>
        <p className="max-w-3xl text-muted-foreground">{project.summary}</p>
        <div className="flex flex-wrap gap-2">
          {project.categories.map((category) => (
            <Badge key={category}>{category}</Badge>
          ))}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="space-y-3">
          <h2 className="text-xl font-semibold">Problem Statement</h2>
          <p className="text-sm text-muted-foreground">{project.problem}</p>
        </div>
        <div className="space-y-3">
          <h2 className="text-xl font-semibold">Role & Users</h2>
          <p className="text-sm text-muted-foreground">{project.role}</p>
          <p className="text-sm text-muted-foreground">
            Target users: {project.targetUsers}
          </p>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Key Features</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          {project.keyFeatures.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <div className="space-y-2 rounded-lg border p-4">
          <h3 className="font-semibold">Frontend Architecture</h3>
          <p className="text-sm text-muted-foreground">
            {project.architecture.frontend}
          </p>
        </div>
        <div className="space-y-2 rounded-lg border p-4">
          <h3 className="font-semibold">Backend Architecture</h3>
          <p className="text-sm text-muted-foreground">
            {project.architecture.backend}
          </p>
        </div>
        <div className="space-y-2 rounded-lg border p-4">
          <h3 className="font-semibold">Database Design</h3>
          <p className="text-sm text-muted-foreground">
            {project.architecture.database}
          </p>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2 rounded-lg border p-4">
          <h3 className="font-semibold">Testing Approach</h3>
          <p className="text-sm text-muted-foreground">{project.testing}</p>
        </div>
        <div className="space-y-2 rounded-lg border p-4">
          <h3 className="font-semibold">Deployment Approach</h3>
          <p className="text-sm text-muted-foreground">{project.deployment}</p>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <div className="space-y-2 rounded-lg border p-4">
          <h3 className="font-semibold">Challenges</h3>
          <p className="text-sm text-muted-foreground">{project.challenges}</p>
        </div>
        <div className="space-y-2 rounded-lg border p-4">
          <h3 className="font-semibold">What I Learned</h3>
          <p className="text-sm text-muted-foreground">{project.learnings}</p>
        </div>
        <div className="space-y-2 rounded-lg border p-4">
          <h3 className="font-semibold">Future Improvements</h3>
          <p className="text-sm text-muted-foreground">
            {project.futureImprovements}
          </p>
        </div>
      </section>

      <section className="flex flex-wrap gap-4">
        <a href={project.liveDemo} target="_blank" rel="noreferrer" className="text-sm">
          Live Demo
        </a>
        <a href={project.github} target="_blank" rel="noreferrer" className="text-sm">
          GitHub
        </a>
      </section>
    </div>
  );
}
