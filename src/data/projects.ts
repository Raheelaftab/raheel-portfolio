export type ProjectCategory =
  | "Frontend"
  | "Full-stack"
  | "AI"
  | "SaaS"
  | "Backend"
  | "UI Components";

export type PortfolioProject = {
  slug: string;
  title: string;
  summary: string;
  categories: ProjectCategory[];
  techStack: string[];
  problem: string;
  role: string;
  targetUsers: string;
  keyFeatures: string[];
  architecture: {
    frontend: string;
    backend: string;
    database: string;
  };
  testing: string;
  deployment: string;
  challenges: string;
  learnings: string;
  futureImprovements: string;
  liveDemo: string;
  github: string;
};

export const projectCategories: ProjectCategory[] = [
  "Frontend",
  "Full-stack",
  "AI",
  "SaaS",
  "Backend",
  "UI Components",
];

export const projects: PortfolioProject[] = [
  {
    slug: "ai-website-analyzer",
    title: "AI Website Analyzer SaaS",
    summary:
      "A SaaS platform that scans business websites and produces AI-driven recommendations across performance, SEO, accessibility, and UX.",
    categories: ["Full-stack", "AI", "SaaS"],
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "ASP.NET Core API",
      "SQL Server",
      "Azure OpenAI",
    ],
    problem:
      "Small and mid-sized businesses struggle to diagnose why their websites underperform without expensive consulting.",
    role: "Product engineer handling frontend architecture, backend API design, and deployment.",
    targetUsers: "Business owners, agencies, and growth teams.",
    keyFeatures: [
      "Website URL scan with multi-score diagnostics",
      "Performance, SEO, accessibility, and security baselines",
      "AI recommendations dashboard",
      "PDF export for shareable reports",
    ],
    architecture: {
      frontend: "Next.js App Router with modular section components and dashboard views.",
      backend:
        "ASP.NET Core REST API for scan orchestration and recommendation generation.",
      database: "SQL Server for report history and user-level project tracking.",
    },
    testing: "Manual QA plus API contract validation and integration smoke checks.",
    deployment: "Vercel for frontend and Azure App Service for API layer.",
    challenges:
      "Balancing scan depth with response times while keeping recommendations actionable.",
    learnings:
      "Prompt design quality directly impacts recommendation usefulness more than model choice alone.",
    futureImprovements:
      "Add scheduled rescans, competitor benchmarking, and collaboration comments.",
    liveDemo: "https://example.com/ai-website-analyzer",
    github: "https://github.com/your-username/ai-website-analyzer",
  },
  {
    slug: "restaurant-booking-payments",
    title: "Restaurant Booking & Payment Platform",
    summary:
      "A booking and payment platform for small restaurants and service businesses with customer and owner dashboards.",
    categories: ["Full-stack", "SaaS", "Backend"],
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "ASP.NET Core",
      "Stripe",
      "PostgreSQL",
    ],
    problem:
      "Small businesses need affordable online booking with integrated payments and simple admin workflows.",
    role: "End-to-end developer for UX flows, payment integration, and backend services.",
    targetUsers: "Local restaurants and appointment-based service owners.",
    keyFeatures: [
      "Business profile and menu/services pages",
      "Booking form with confirmations",
      "Stripe test-mode payment processing",
      "Owner dashboard with booking and payment history",
    ],
    architecture: {
      frontend: "Composable booking and dashboard screens built in Next.js.",
      backend:
        "ASP.NET Core APIs for booking lifecycle, payment confirmation, and admin reports.",
      database:
        "PostgreSQL relational schema for businesses, bookings, and transactions.",
    },
    testing: "Checkout edge cases tested with Stripe test cards and end-to-end booking scenarios.",
    deployment: "Vercel frontend with cloud-hosted API and managed database.",
    challenges:
      "Handling payment-state consistency between Stripe webhooks and booking status updates.",
    learnings:
      "Clear state transitions simplify reconciliation and reduce support tickets.",
    futureImprovements:
      "Add SMS reminders, waitlist automation, and multi-location support.",
    liveDemo: "https://example.com/restaurant-booking",
    github: "https://github.com/your-username/restaurant-booking-platform",
  },
  {
    slug: "enterprise-task-dashboard",
    title: "Enterprise Task Management Dashboard",
    summary:
      "A role-based task and sprint visibility dashboard with Kanban workflows, analytics, and real-time team collaboration.",
    categories: ["Frontend", "Full-stack", "Backend"],
    techStack: [
      "React",
      "Next.js",
      "TypeScript",
      "ASP.NET Core",
      "SignalR",
      "SQL Server",
    ],
    problem:
      "Teams need transparent sprint execution and cleaner communication across product and engineering.",
    role: "Frontend lead with backend collaboration for API and realtime event architecture.",
    targetUsers: "Engineering teams, product managers, and delivery leads.",
    keyFeatures: [
      "Kanban board with status workflows",
      "Task assignment, comments, and notifications",
      "Team dashboard with charts and sprint views",
      "Role-based access and permissioned actions",
    ],
    architecture: {
      frontend: "State-driven React UI with modular board, detail, and analytics components.",
      backend:
        "ASP.NET Core API with SignalR for task updates and notification events.",
      database: "SQL Server normalized model for projects, sprints, tasks, and activity logs.",
    },
    testing: "Component-level tests plus API integration tests and manual sprint workflow checks.",
    deployment: "Containerized services with CI/CD pipelines to cloud environments.",
    challenges:
      "Keeping realtime updates predictable while preserving auditability and role boundaries.",
    learnings:
      "Explicit domain events and optimistic UI patterns significantly improve responsiveness.",
    futureImprovements:
      "Introduce workload forecasting and cross-team dependency mapping.",
    liveDemo: "https://example.com/enterprise-task-dashboard",
    github: "https://github.com/your-username/enterprise-task-dashboard",
  },
];
