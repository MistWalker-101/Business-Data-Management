import { modules } from "@/lib/content";

export const weeks = modules.map((m) => ({ id: m.id, title: m.title, blurb: m.blurb, first: m.topics[0].id, topics: m.topics }));
