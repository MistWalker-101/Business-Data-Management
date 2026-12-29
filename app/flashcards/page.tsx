import type { Metadata } from "next";
import { Suspense } from "react";
import Cover from "@/components/Cover";
import Flashcards from "@/components/Flashcards";
import { page } from "@/components/ui";

export const metadata: Metadata = { title: "Flashcards | Business Data Management" };

export default function FlashcardsPage() {
  return (
    <>
      <Cover>
        <h1 className="font-display text-4xl sm:text-5xl">Flashcards</h1>
        <p className="mt-3 max-w-[64ch] text-lg leading-relaxed">
          One card per lesson. Say the definition out loud, then flip. Cards you miss come back later in the session and wait in the missed pile until you get them.
        </p>
      </Cover>
      <div className={`${page} py-10`}>
        <div className="max-w-4xl">
          <Suspense fallback={null}>
            <Flashcards />
          </Suspense>
        </div>
      </div>
    </>
  );
}
