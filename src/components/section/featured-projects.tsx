import { ProjectCard } from "@/components/project/project-card";
import { projects } from "@/data/projects";

export function FeaturedProjects() {
  return (
    <section className="space-y-4 py-8">
      <h3 className="text-2xl font-semibold tracking-tight">Featured Projects</h3>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.slice(0, 3).map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
