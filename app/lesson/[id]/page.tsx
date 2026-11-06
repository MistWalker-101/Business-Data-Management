import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Lesson from "@/components/Lesson";
import LessonNav from "@/components/LessonNav";
import { lessons } from "@/lib/lessons";

// A static export has no server: every lesson page is built ahead of time, and anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return lessons.map(({ topic }) => ({ id: topic.id }));
}

export async function generateMetadata({ params }: PageProps<"/lesson/[id]">): Promise<Metadata> {
  const { id } = await params;
  const entry = lessons.find(({ topic }) => topic.id === id);
  return { title: entry ? `${entry.topic.title} | Business Data Management` : "Business Data Management" };
}

export default async function LessonPage({ params }: PageProps<"/lesson/[id]">) {
  const { id } = await params;
  const index = lessons.findIndex(({ topic }) => topic.id === id);
  if (index === -1) notFound();

  const { topic, module } = lessons[index];
  const prev = lessons[index - 1]?.topic;
  const next = lessons[index + 1]?.topic;

  return (
    <div className="space-y-8">
      <p className="font-mono text-xs text-muted">
        <Link href="/" className="hover:text-accent">
          Welcome
        </Link>{" "}
        / Module {module.id} · {module.title} · Lesson {index + 1} of {lessons.length}
      </p>
      <Lesson t={topic} />
      <LessonNav
        prev={prev && { id: prev.id, title: prev.title }}
        next={next && { id: next.id, title: next.title }}
      />
    </div>
  );
}
