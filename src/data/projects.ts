export type ProjectCategory = "Full-stack" | "Next.js" | ".NET";

export type TechDecision = {
  title: string;
  detail: string;
};

export type PortfolioProject = {
  slug: string;
  title: string;
  summary: string;
  status?: string;
  categories: ProjectCategory[];
  techStack: string[];
  problem: string;
  keyFeatures: string[];
  architecture: {
    frontend: string;
    backend: string;
    data: string;
  };
  techDecisions: TechDecision[];
  learnings: string;
  github?: string;
  liveDemo?: string;
  availabilityNote?: string;
};

export const projectCategories: ProjectCategory[] = [
  "Full-stack",
  "Next.js",
  ".NET",
];

export const projects: PortfolioProject[] = [
  {
    slug: "daily-compass",
    title: "Daily Compass",
    summary:
      "A personal productivity and finance app combining daily task planning, Top 3 focus, timers, weekly reviews, budgeting, a Telegram bot, PWA support, and an MCP server so an AI assistant can read and update data.",
    categories: ["Full-stack", "Next.js"],
    techStack: [
      "Next.js 16 App Router",
      "TypeScript",
      "Tailwind",
      "shadcn/ui",
      "Drizzle ORM",
      "Neon Postgres",
      "Zod",
      "Recharts",
      "Vercel",
    ],
    problem:
      "Managing daily priorities, focus sessions, weekly reflections, and personal budgets across separate tools creates friction and scattered context. I wanted a single private workspace designed around my daily routine—accessible on mobile as a PWA, via Telegram for quick capture, and programmatically by an AI assistant.",
    keyFeatures: [
      "Daily task management with Top 3 priorities and focus timers",
      "Structured weekly review workflow to reflect and plan ahead",
      "Personal finance module with category budgets, credit cards, and monthly plans",
      "Telegram bot integration for fast capture and updates on the go",
      "Installable Progressive Web App (PWA) experience",
      "MCP (Model Context Protocol) server allowing an AI assistant to securely read and update tasks and finance records",
    ],
    architecture: {
      frontend:
        "Next.js 16 App Router with TypeScript, Tailwind CSS, shadcn/ui components, Recharts visualizations, and PWA manifest/service worker support.",
      backend:
        "Next.js Route Handlers and Server Actions validated with Zod, plus a dedicated MCP endpoint and Telegram webhook handler.",
      data: "Neon serverless PostgreSQL modeled with Drizzle ORM for type-safe queries, migrations, and relational integrity across tasks, reviews, and financial accounts.",
    },
    techDecisions: [
      {
        title: "MCP Endpoint for AI Assistant Integration",
        detail:
          "Exposed a typed Model Context Protocol endpoint backed by the same Zod-validated domain logic as the web UI, enabling an AI assistant to query and update tasks, reviews, and budget items safely.",
      },
      {
        title: "Authentication with bcrypt & jose JWT Cookies",
        detail:
          "Implemented single-user authentication using bcrypt password hashing and HTTP-only signed JWT cookies via jose, keeping session handling lightweight, stateless, and compatible with edge/serverless runtimes.",
      },
      {
        title: "Consistent Timezone Handling",
        detail:
          "Standardized date boundaries for daily Top 3 lists, streaks, and weekly reviews by anchoring user-local calendar dates separately from UTC timestamps so late-night entries never roll over into the wrong day.",
      },
    ],
    learnings:
      "Sharing Zod schemas and domain services across the web app, Telegram bot, and MCP server kept behavior consistent and prevented duplicated validation rules. Explicit timezone handling early in schema design also eliminated subtle off-by-one-day bugs in daily and weekly views.",
    github: "https://github.com/Raheelaftab/daily-compass",
    availabilityNote: "Private single-user app (source code available on GitHub; no public demo).",
  },
  {
    slug: "tire-ecommerce",
    title: "Tire E-commerce Platform",
    summary:
      "An online tire store where customers search by vehicle (make, model, and year) to view OEM-fit tire sizes, browse compatible tires, and check out, paired with an admin area for markup rules and price overrides.",
    status: "In progress",
    categories: ["Full-stack", ".NET", "Next.js"],
    techStack: [
      ".NET 10",
      "ASP.NET Core Web API",
      "Clean Architecture",
      "Entity Framework Core",
      "SQL Server",
      "Next.js",
      "TypeScript",
    ],
    problem:
      "Buying tires online is error-prone when shoppers do not know their exact tire dimensions. Customers need a reliable vehicle-first lookup (make, model, year) that maps to OEM-fit sizes, while store operators need flexible pricing control through configurable markup rules and product-level overrides.",
    keyFeatures: [
      "Vehicle fitment search by make, model, and year returning OEM-fit tire sizes",
      "Tire catalog browsing filtered by compatible fitment sizes and specifications",
      "End-to-end cart and checkout flow",
      "Admin area for managing tiered markup rules and manual price overrides",
      "External vehicle and tire-size API integration with response caching and a call budget guard",
      "Sample-data mode isolated strictly to development environments",
    ],
    architecture: {
      frontend:
        "Next.js and TypeScript storefront and admin interface with typed API clients for vehicle fitment lookup, catalog browsing, checkout, and pricing management.",
      backend:
        ".NET 10 ASP.NET Core Web API structured with Clean Architecture, separating domain pricing/fitment rules, application use cases, and external provider integrations.",
      data: "SQL Server accessed through Entity Framework Core for catalog records, orders, markup rules, price overrides, and cached fitment lookups.",
    },
    techDecisions: [
      {
        title: "External Vehicle & Tire-Size API with Caching and Call Budget Guard",
        detail:
          "Wrapped the third-party fitment API behind an application-layer gateway that caches make/model/year lookups and enforces a strict call budget guard to control external API costs and protect against traffic spikes.",
      },
      {
        title: "Clean Architecture in .NET 10",
        detail:
          "Isolated pricing calculations, markup rule precedence, and override logic inside the domain and application layers so business rules can be tested independently of EF Core and external HTTP providers.",
      },
      {
        title: "Development-Only Sample-Data Mode",
        detail:
          "Built a toggleable sample-data provider gated strictly to development environments so local UI and checkout flows can be exercised without consuming live third-party API quota.",
      },
    ],
    learnings:
      "Designing external API integrations with caching and explicit budget guards from day one keeps development predictable and prevents runaway third-party costs. Keeping pricing rules and overrides cleanly separated in the domain layer also makes complex margin logic straightforward to reason about and extend.",
    availabilityNote: "Currently in progress; private repository.",
  },
];
