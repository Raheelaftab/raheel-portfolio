"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { buttonVariants } from "@/components/ui/button";
import { experienceSummary, personalInfo } from "@/data/personal";
import { socialLinks } from "@/data/social-links";
import { cn } from "@/lib/utils";

export function HomeHero() {
  return (
    <section className="space-y-6 py-10 sm:py-12">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-4"
      >
        <p className="text-sm text-muted-foreground">Hello, I&apos;m</p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          {personalInfo.name}
        </h1>
        <h2 className="text-xl text-muted-foreground sm:text-2xl">
          {personalInfo.title}
        </h2>
        <p className="max-w-3xl text-base text-muted-foreground sm:text-lg">
          {personalInfo.headline}
        </p>
        <p className="text-sm text-muted-foreground">
          {experienceSummary.years} years • {experienceSummary.focus}
        </p>
      </motion.div>

      <div className="flex flex-wrap gap-3">
        <Link href="/projects" className={buttonVariants()}>
          View Projects
        </Link>
        <a
          href="/Raheel_Aftab_Resume.pdf"
          download
          className={cn(buttonVariants({ variant: "outline" }))}
        >
          Download Resume
        </a>
        <Link
          href="/contact"
          className={cn(buttonVariants({ variant: "secondary" }))}
        >
          Contact Me
        </Link>
      </div>

      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
        <a
          href={socialLinks.github}
          target="_blank"
          rel="noreferrer"
          className="underline-offset-4 transition hover:text-foreground hover:underline"
        >
          GitHub
        </a>
        <span aria-hidden="true">·</span>
        <a
          href={socialLinks.linkedin}
          target="_blank"
          rel="noreferrer"
          className="underline-offset-4 transition hover:text-foreground hover:underline"
        >
          LinkedIn
        </a>
        <span aria-hidden="true">·</span>
        <a
          href={socialLinks.email}
          className="underline-offset-4 transition hover:text-foreground hover:underline"
        >
          {personalInfo.email}
        </a>
      </div>
    </section>
  );
}
