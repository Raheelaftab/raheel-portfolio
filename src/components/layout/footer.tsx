import { personalInfo } from "@/data/personal";
import { socialLinks } from "@/data/social-links";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>{personalInfo.email}</p>
        <div className="flex items-center gap-4">
          <a href={socialLinks.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={socialLinks.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
        <p>© {new Date().getFullYear()} {personalInfo.name}</p>
      </div>
    </footer>
  );
}
