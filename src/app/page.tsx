import type { Metadata } from "next";

import { ContactCta } from "@/components/section/contact-cta";
import { ExperienceHighlights } from "@/components/section/experience-highlights";
import { FeaturedProjects } from "@/components/section/featured-projects";
import { HomeHero } from "@/components/section/home-hero";
import { SkillsPreview } from "@/components/section/skills-preview";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Home",
  description: siteConfig.description,
};

export default function Home() {
  return (
    <div className="space-y-2">
      <HomeHero />
      <SkillsPreview />
      <FeaturedProjects />
      <ExperienceHighlights />
      <ContactCta />
    </div>
  );
}
