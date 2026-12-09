export const siteConfig = {
  name: "Raheel Aftab | Senior Full-Stack Developer",
  description:
    "Senior Full-Stack Developer with 8+ years of experience building scalable web applications with Angular, React, Next.js, ASP.NET Core, and Azure.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://raheel-portfolio-omega.vercel.app",
  ogImage: "/opengraph-image",
  email: "raheel.aftab9@gmail.com",
  links: {
    github: "https://github.com/Raheelaftab",
    linkedin: "https://www.linkedin.com/in/raheel-aftab-b19148bb/",
  },
} as const;
