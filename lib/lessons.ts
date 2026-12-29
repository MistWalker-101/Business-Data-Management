import { modules, type Module, type Topic } from "@/lib/content";

export type LessonEntry = { topic: Topic; module: Module };

/** Every lesson in reading order, across weeks. Previous/Next follow this order. */
export const lessons: LessonEntry[] = modules.flatMap((module) => module.topics.map((topic) => ({ topic, module })));

export type LessonLink = {
  id: string;
  title: string;
  summary: string;
  lecture: string;
  week: string;
  weekTitle: string;
};

/** What the side rail and search need, without the lesson content. */
export const lessonLinks: LessonLink[] = lessons.map(({ topic, module }) => ({
  id: topic.id,
  title: topic.title,
  summary: topic.summary,
  lecture: topic.lecture,
  week: module.id,
  weekTitle: module.title,
}));
