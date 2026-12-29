import type { Metadata } from "next";
import BankHome from "@/components/bank/BankHome";
import Cover from "@/components/Cover";
import { page } from "@/components/ui";
import bankIndex from "@/lib/bank-index.json";

export const metadata: Metadata = {
  title: "Question bank | Business Data Management",
  description: "End Term papers, mocks and quick practice, sorted by week, with a worked answer for every question.",
};

export default function QuestionsPage() {
  return (
    <>
      <Cover>
        <h1 className="font-display text-4xl sm:text-5xl">Question bank</h1>
        <p className="mt-3 max-w-[64ch] text-lg leading-relaxed">
          {bankIndex.total} questions from End Term papers, mocks and quick practice, each with a worked answer.
        </p>
      </Cover>
      <div className={`${page} py-10`}>
        <BankHome />
      </div>
    </>
  );
}
