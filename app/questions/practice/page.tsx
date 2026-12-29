import type { Metadata } from "next";
import { Suspense } from "react";
import Practice from "@/components/bank/Practice";

export const metadata: Metadata = { title: "Practise questions | Business Data Management" };

export default function PracticePage() {
  // Which questions to show is in the query string, which a static page only knows in the browser.
  return (
    <Suspense fallback={<p className="px-6 py-20 text-center text-muted">Loading questions…</p>}>
      <Practice />
    </Suspense>
  );
}
