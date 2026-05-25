export const siteConfig = {
  name: "Raheel Aftab Portfolio",
  description:
    "Senior Frontend-Focused Full-Stack Developer building modern frontend applications with React, TypeScript, and Next.js, backed by ASP.NET Core and Azure delivery.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  ogImage: "/opengraph-image",
  email: "raheel.aftab.dev@gmail.com",
  links: {
    github: "https://github.com/your-username",
    linkedin: "https://www.linkedin.com/in/your-linkedin",
  },
} as const;
