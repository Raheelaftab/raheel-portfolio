export type SkillCategory = {
  category: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend",
    items: [
      "Angular (2+)",
      "RxJS",
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind",
    ],
  },
  {
    category: "Backend",
    items: [
      "C#",
      "ASP.NET Core",
      ".NET MVC",
      "REST APIs",
      "Entity Framework Core",
    ],
  },
  {
    category: "Data",
    items: [
      "SQL Server",
      "T-SQL",
      "PostgreSQL",
      "Cosmos DB",
      "Redis",
      "MongoDB",
    ],
  },
  {
    category: "Cloud & DevOps",
    items: [
      "Azure App Services",
      "Azure DevOps CI/CD",
      "Docker",
      "Vercel",
      "AWS EC2/S3",
    ],
  },
];
