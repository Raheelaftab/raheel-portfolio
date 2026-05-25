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
    <Card className="h-full">
      <CardHeader>
        <CardTitle>{project.title}</CardTitle>
        <CardDescription>{project.summary}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {project.categories.map((category) => (
            <Badge key={category} variant="secondary">
              {category}
            </Badge>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          {project.techStack.slice(0, 5).join(" • ")}
        </p>
      </CardContent>
      <CardFooter className="flex flex-wrap items-center gap-4">
        <a href={project.liveDemo} target="_blank" rel="noreferrer" className="text-sm">
          Live Demo
        </a>
        <a href={project.github} target="_blank" rel="noreferrer" className="text-sm">
          GitHub
        </a>
        <Link href={`/projects/${project.slug}`} className="text-sm font-medium">
          Case Study
        </Link>
      </CardFooter>
    </Card>
  );
}
