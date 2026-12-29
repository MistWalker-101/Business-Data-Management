/** The parts of a lesson page, in reading order. Client-safe: no lesson content is imported here. */
export const PART_LABEL = {
  story: "In a story",
  notes: "Notes",
  picture: "See it",
  details: "In detail",
  example: "Worked example",
  try: "Try it",
  practise: "Practise it",
  check: "Check yourself",
  exam: "Exam questions",
} as const;
export type PartId = keyof typeof PART_LABEL;
