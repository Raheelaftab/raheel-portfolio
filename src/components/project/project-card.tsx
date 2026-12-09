import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { PortfolioProject } from "@/data/projects";

type ProjectCardProps = {
  project: PortfolioProject;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="flex h-full flex-col">
      <CardHeader className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle>{project.title}</CardTitle>
          {project.status ? (
            <Badge variant="outline">{project.status}</Badge>
          ) : null}
        </div>
        <CardDescription>{project.summary}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 space-y-3">
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <Badge key={tech} variant="secondary">
              {tech}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex flex-wrap items-center gap-4">
        <Link
          href={`/projects/${project.slug}`}
          className="text-sm font-medium underline-offset-4 hover:underline"
        >
          Case Study
        </Link>
        {project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-muted-foreground underline-offset-4 transition hover:text-foreground hover:underline"
          >
            GitHub
          </a>
        ) : null}
        {project.liveDemo ? (
          <a
            href={project.liveDemo}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-muted-foreground underline-offset-4 transition hover:text-foreground hover:underline"
          >
            Live Demo
          </a>
        ) : null}
      </CardFooter>
    </Card>
  );
}
