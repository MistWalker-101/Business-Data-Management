import ProgressView from "@/components/ProgressView";

export default function ProgressPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Your progress</h1>
      <p className="text-sm text-muted">Saved in this browser only.</p>
      <ProgressView />
    </div>
  );
}
