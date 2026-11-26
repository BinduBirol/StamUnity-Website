"use client";

import { RotateCcw } from "lucide-react";
import { useEffect } from "react";
import { Container } from "@/components/ui/Container";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container size="narrow" className="py-28 text-center">
      <h1 className="text-3xl font-bold sm:text-4xl">Something went wrong</h1>
      <p className="mt-4 text-lg text-muted">
        Take a breath — it’s not you. Please try again, and if it keeps happening, come back in a little
        while.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 inline-flex h-13 items-center justify-center gap-2 rounded-full bg-brand-600 px-7 text-base font-semibold text-white transition-colors hover:bg-brand-700 dark:bg-brand-400 dark:text-[#0a1024] dark:hover:bg-brand-300"
      >
        <RotateCcw aria-hidden className="size-4" />
        Try again
      </button>
    </Container>
  );
}
