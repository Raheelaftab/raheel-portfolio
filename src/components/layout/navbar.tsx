"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { navLinks } from "@/data/navigation";
import { personalInfo } from "@/data/personal";
import { socialLinks } from "@/data/social-links";
import { cn } from "@/lib/utils";

const ThemeToggle = dynamic(
  () =>
    import("@/components/layout/theme-toggle").then(
      (module) => module.ThemeToggle,
    ),
  {
    ssr: false,
    loading: () => (
      <Button variant="ghost" size="icon" aria-label="Theme loading" disabled />
    ),
  },
);

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4">
        <Link href="/" className="font-semibold tracking-tight">
          {personalInfo.name}
        </Link>

        <nav className="hidden items-center gap-5 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className={cn(
                "text-sm text-muted-foreground transition hover:text-foreground",
                pathname === link.href && "text-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-muted-foreground transition hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-muted-foreground transition hover:text-foreground"
          >
            LinkedIn
          </a>
          <a
            href={socialLinks.email}
            className="text-sm text-muted-foreground transition hover:text-foreground"
          >
            Email
          </a>
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen((value) => !value)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {isOpen ? (
        <div className="border-t px-4 py-4 md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                aria-current={pathname === link.href ? "page" : undefined}
                className={cn(
                  "text-sm text-muted-foreground transition hover:text-foreground",
                  pathname === link.href && "text-foreground",
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-muted-foreground transition hover:text-foreground"
              >
                GitHub
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-muted-foreground transition hover:text-foreground"
              >
                LinkedIn
              </a>
              <a
                href={socialLinks.email}
                className="text-sm text-muted-foreground transition hover:text-foreground"
              >
                Email
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
