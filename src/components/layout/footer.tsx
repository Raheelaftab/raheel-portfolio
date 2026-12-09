import { personalInfo } from "@/data/personal";
import { socialLinks } from "@/data/social-links";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <a
          href={socialLinks.email}
          className="transition hover:text-foreground hover:underline"
        >
          {personalInfo.email}
        </a>
        <div className="flex items-center gap-4">
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-foreground hover:underline"
          >
            LinkedIn
          </a>
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-foreground hover:underline"
          >
            GitHub
          </a>
        </div>
        <p>
          © {new Date().getFullYear()} {personalInfo.name}
        </p>
      </div>
    </footer>
  );
}
