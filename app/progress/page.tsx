import type { Metadata } from "next";
import Cover from "@/components/Cover";
import ProgressView from "@/components/ProgressView";
import { page } from "@/components/ui";

export const metadata: Metadata = { title: "Your progress | Business Data Management" };

export default function ProgressPage() {
  return (
    <>
      <Cover>
        <h1 className="font-display text-4xl sm:text-5xl">Your progress</h1>
        <p className="mt-3 text-lg">Saved in this browser only.</p>
      </Cover>
      <div className={`${page} py-10`}>
        <ProgressView />
      </div>
    </>
  );
}
