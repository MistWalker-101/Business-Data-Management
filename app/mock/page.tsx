import type { Metadata } from "next";
import Link from "next/link";
import Cover from "@/components/Cover";
import MockTest from "@/components/MockTest";
import { page } from "@/components/ui";

export const metadata: Metadata = {
  title: "Quick test | Business Data Management",
  description: "A timed test drawn from every lesson's check questions, with a breakdown of your weakest modules.",
};

export default function MockPage() {
  return (
    <>
      <Cover>
        <p className="text-cover-soft">
          <Link href="/questions" className="underline decoration-cover-line underline-offset-4 hover:text-cover-ink">
            Question bank
          </Link>
        </p>
        <h1 className="mt-1.5 font-display text-4xl sm:text-5xl">Quick test from the lessons</h1>
        <p className="mt-3 max-w-[64ch] text-lg leading-relaxed">
          A timed set of questions drawn at random from the lesson checks. You see the answers at the end, along with which modules need more work.
        </p>
      </Cover>
      <div className={`${page} py-10`}>
        <MockTest />
      </div>
    </>
  );
}
