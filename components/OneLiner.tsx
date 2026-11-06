// Two short analogies shown without labels: the reader should feel the comparison, not be told its source.
export default function OneLiner({ love, cafe }: { love: string; cafe: string }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 my-6">
      <p className="rounded-lg border border-border border-l-4 border-l-love bg-panel p-4 text-sm leading-relaxed italic">{love}</p>
      <p className="rounded-lg border border-border border-l-4 border-l-cafe bg-panel p-4 text-sm leading-relaxed italic">{cafe}</p>
    </div>
  );
}
