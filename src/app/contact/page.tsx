import type { Metadata } from "next";

import { ContactForm } from "@/components/section/contact-form";
import { personalInfo } from "@/data/personal";
import { socialLinks } from "@/data/social-links";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Raheel Aftab for senior frontend and full-stack opportunities, consulting, and collaborations.",
  alternates: {
    canonical: `${siteConfig.url}/contact`,
  },
};

export default function ContactPage() {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <section className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Contact</h1>
        <p className="text-muted-foreground">
          I&apos;m open to senior frontend and full-stack roles, consulting, and
          collaboration opportunities.
        </p>
        <div className="space-y-2 text-sm">
          <p>Email: {personalInfo.email}</p>
          <p>
            LinkedIn:{" "}
            <a href={socialLinks.linkedin} className="underline" target="_blank" rel="noreferrer">
              Profile
            </a>
          </p>
          <p>
            GitHub:{" "}
            <a href={socialLinks.github} className="underline" target="_blank" rel="noreferrer">
              Repositories
            </a>
          </p>
        </div>
      </section>

      <section className="rounded-xl border p-5">
        <ContactForm />
      </section>
    </div>
  );
}
