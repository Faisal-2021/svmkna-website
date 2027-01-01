import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SCHOOL } from "@/data/school";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 py-20 text-center">
      <img
        src={SCHOOL.logo}
        alt="Saraswati Vidya Mandir emblem"
        className="h-20 w-20 rounded-full object-contain drop-shadow-sm"
      />
      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-saffron">
        Page Not Found · 404
      </p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-ink sm:text-5xl">
        We couldn&apos;t find that page.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
        The link you followed may have moved or no longer exists. Return to the main{" "}
        {SCHOOL.shortName} homepage below.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-maroon-deep"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Home
      </Link>
    </main>
  );
}
