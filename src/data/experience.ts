export type Achievement = {
  title: string;
  metric: string;
  description: string;
};

export const achievements: Achievement[] = [
  {
    title: "Led cross-functional delivery",
    metric: "Led a team of 5 developers",
    description:
      "Drove architecture decisions, sprint planning, and quality standards for enterprise features.",
  },
  {
    title: "Delivered ahead of schedule",
    metric: "Critical application shipped 3 weeks early",
    description:
      "Reduced delivery risk with clearer scope slicing and predictable release management.",
  },
  {
    title: "Modernized legacy platform",
    metric: "Migrated ASP.NET MVC to .NET Core + React",
    description:
      "Improved maintainability and enabled faster feature iteration across teams.",
  },
  {
    title: "Simplified engineering velocity",
    metric: "Reduced codebase complexity by ~40%",
    description:
      "Introduced modular frontend patterns and reusable backend service layers.",
  },
  {
    title: "Accelerated releases",
    metric: "Deployment time cut to under 15 minutes",
    description:
      "Automated build and release stages with CI/CD workflows in Azure DevOps.",
  },
  {
    title: "Improved engagement",
    metric: "Bounce rate improved by 25%",
    description:
      "Redesigned UI flows for clarity and speed, resulting in stronger user retention.",
  },
];
