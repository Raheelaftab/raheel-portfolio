export type SkillCategory = {
  category: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend",
    items: [
      "React",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Angular",
      "Tailwind CSS",
      "Next.js",
    ],
  },
  {
    category: "Backend",
    items: ["ASP.NET Core", "C#", "REST APIs", ".NET MVC", "VB.NET"],
  },
  {
    category: "Database",
    items: ["SQL Server", "T-SQL", "Cosmos DB", "Redis", "MongoDB"],
  },
  {
    category: "Cloud & DevOps",
    items: [
      "Azure App Services",
      "Azure DevOps",
      "Docker",
      "CI/CD",
      "AWS EC2/S3",
    ],
  },
  {
    category: "Testing",
    items: ["NUnit", "xUnit", "Jasmine", "Karma", "Playwright (Learning)"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "Postman", "Swagger", "Visual Studio", "VS Code"],
  },
];
