import Quiz from "@/components/Quiz";
import { quiz1 } from "@/lib/content";

export default function Quiz1Page() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Quiz 1 practice</h1>
      <p className="text-sm text-muted">
        Mixed questions from every finished topic in Phase 1. More are added as lessons land.
      </p>
      <Quiz questions={quiz1} scoreId="quiz1" />
    </div>
  );
}
