import Flashcards from "@/components/Flashcards";

export default function FlashcardsPage() {
  return (
    <div className="mx-auto w-full max-w-4xl space-y-4">
      <h1 className="text-2xl font-semibold">Flashcards</h1>
      <p className="text-sm text-muted">
        One card per lesson. Say the definition out loud, then flip. Cards you miss come back first.
      </p>
      <Flashcards />
    </div>
  );
}
