import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-3xl font-bold tracking-tight">Page not found</h1>
      <p className="max-w-xl text-sm text-muted-foreground">
        The page you are looking for does not exist or may have moved.
      </p>
      <Link href="/" className={buttonVariants()}>
        Go back home
      </Link>
    </div>
  );
}
