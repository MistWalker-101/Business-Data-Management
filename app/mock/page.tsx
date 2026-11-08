import type { Metadata } from "next";
import MockTest from "@/components/MockTest";

export const metadata: Metadata = {
  title: "Mock test · Business Data Management",
  description: "A timed test drawn from every lesson's check questions, with a breakdown of your weakest modules.",
};

export default function MockPage() {
  return (
    <div className="mx-auto w-full max-w-5xl space-y-4">
      <h1 className="text-2xl font-semibold">Mock test</h1>
      <p className="text-sm text-muted">
        A timed set of questions drawn at random from the lesson checks. You see the answers at the end, along with which modules need more work.
      </p>
      <MockTest />
    </div>
  );
}
