// Two short analogies shown without labels: the reader should feel the comparison, not be told its source.
export default function OneLiner({ love, cafe }: { love: string; cafe: string }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <p className="rounded-xl bg-love/8 px-5 py-4 text-lg italic leading-snug">{love}</p>
      <p className="rounded-xl bg-thread/20 px-5 py-4 text-lg italic leading-snug">{cafe}</p>
    </div>
  );
}
