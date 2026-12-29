import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AutoDone from "@/components/AutoDone";
import Cover from "@/components/Cover";
import Lesson from "@/components/Lesson";
import LessonSwipe from "@/components/LessonSwipe";
import PrevNext from "@/components/PrevNext";
import { page } from "@/components/ui";
import { lessons } from "@/lib/lessons";
import { lessonHref } from "@/lib/routes";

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

  const before = prev ? { href: lessonHref(prev.id), title: prev.title } : { href: "/", title: "Welcome" };
  const after = next ? { href: lessonHref(next.id), title: next.title } : { href: "/flashcards", title: "Review with flashcards" };
  const inWeek = module.topics.findIndex((t) => t.id === id) + 1;

  return (
    <>
      <LessonSwipe key={`swipe-${topic.id}`} prev={before} next={after}>
      <Cover>
        <p className="text-cover-soft">
          Week {module.id}, lesson {inWeek} of {module.topics.length}
        </p>
        <h1 className="mt-1.5 max-w-[20ch] font-display text-4xl sm:text-5xl">{topic.title}</h1>
        <p className="mt-3 max-w-[58ch] text-lg leading-relaxed">{topic.summary}</p>
        <p className="mt-2 text-cover-soft">Transcript {topic.lecture}</p>
        {inWeek === 1 && (
          <p className="mt-5 max-w-[62ch] border-t border-cover-line pt-4">
            <span className="font-semibold text-thread">This week: {module.title}.</span> {module.blurb}
          </p>
        )}
      </Cover>
      <div className={`${page} pt-10`}>
        <Lesson t={topic} weekId={module.id} cardWeek={topic.ready} />
      </div>
      </LessonSwipe>
      <AutoDone key={topic.id} topicId={topic.id} />
      <PrevNext label="Lessons before and after" prev={before} next={after} />
    </>
  );
}
