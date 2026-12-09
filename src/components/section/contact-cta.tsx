import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { socialLinks } from "@/data/social-links";
import { cn } from "@/lib/utils";

export function ContactCta() {
  return (
    <section className="rounded-xl border bg-muted/40 px-6 py-10 text-center">
      <h3 className="text-2xl font-semibold tracking-tight">
        Let&apos;s build something impactful
      </h3>
      <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
        I&apos;m open to senior full-stack engineering roles where product
        quality, clean architecture, and reliable delivery matter.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/contact" className={buttonVariants()}>
          Start a Conversation
        </Link>
        <a
          href={socialLinks.email}
          className={cn(buttonVariants({ variant: "outline" }))}
        >
          Email Me
        </a>
      </div>
    </section>
  );
}
