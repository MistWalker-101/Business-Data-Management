import { modules, type Module, type Topic } from "@/lib/content";

export type LessonEntry = { topic: Topic; module: Module };

/** Every lesson in reading order, across modules. Previous/Next follow this order. */
export const lessons: LessonEntry[] = modules.flatMap((module) => module.topics.map((topic) => ({ topic, module })));

/** What the header and side bar need, without the lesson content. */
export const lessonLinks = lessons.map(({ topic, module }) => ({
  id: topic.id,
  title: topic.title,
  lecture: topic.lecture,
  module: module.id,
  moduleTitle: module.title,
}));
