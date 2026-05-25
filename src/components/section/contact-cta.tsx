import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export function ContactCta() {
  return (
    <section className="rounded-xl border bg-muted/40 px-6 py-10 text-center">
      <h3 className="text-2xl font-semibold tracking-tight">
        Let&apos;s build something impactful
      </h3>
      <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
        I&apos;m open to senior frontend and full-stack opportunities where product
        quality, performance, and engineering craftsmanship matter.
      </p>
      <div className="mt-6">
        <Link href="/contact" className={buttonVariants()}>
          Start a Conversation
        </Link>
      </div>
    </section>
  );
}
