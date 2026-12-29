import { activities } from "@/lib/activities";
import type { Topic } from "@/lib/content";
import type { PartId } from "@/lib/parts";
import { stories } from "@/lib/stories";
import { visuals } from "@/lib/visuals";

/** Which parts this lesson has. Used by the lesson itself and by every menu that lists its subtopics. */
export function partsOf(t: Topic): PartId[] {
  if (!t.ready) return [];
  const has: Record<PartId, boolean> = {
    story: !!stories[t.id],
    notes: true,
    picture: !!visuals[t.id],
    details: !!(t.lists?.length || t.table),
    example: !!t.worked,
    try: !!t.sandbox,
    practise: !!activities[t.id],
    check: !!t.checks,
    exam: true,
  };
  return (Object.keys(has) as PartId[]).filter((id) => has[id]);
}
