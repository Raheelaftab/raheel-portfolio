"use client";

import { useMemo, useState } from "react";

import { ProjectCard } from "@/components/project/project-card";
import { Button } from "@/components/ui/button";
import {
  projectCategories,
  projects,
  type ProjectCategory,
} from "@/data/projects";

type CategoryFilter = ProjectCategory | "All";

export function ProjectsGrid() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") {
      return projects;
    }

    return projects.filter((project) =>
      project.categories.includes(activeCategory),
    );
  }, [activeCategory]);

  return (
    <>
      <section className="flex flex-wrap gap-2">
        <Button
          variant={activeCategory === "All" ? "default" : "outline"}
          size="sm"
          onClick={() => setActiveCategory("All")}
        >
          All
        </Button>
        {projectCategories.map((category) => (
          <Button
            key={category}
            variant={activeCategory === category ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </Button>
        ))}
      </section>

      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </section>
    </>
  );
}
