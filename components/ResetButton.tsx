"use client";

import { useState } from "react";
import Icon from "@/components/Icon";
import { btn } from "@/components/ui";

/** Asks once more in the same place, without a pop-up, then clears. `what` names the set for screen readers. */
export default function ResetButton({ what, label = "Reset", onReset }: { what: string; label?: string; onReset: () => void }) {
  const [asking, setAsking] = useState(false);
  if (!asking)
    return (
      <button type="button" onClick={() => setAsking(true)} aria-label={`${label}: ${what}`} className={btn}>
        <Icon name="retry" className="size-4" /> {label}
      </button>
    );
  return (
    <span role="group" aria-label={`Reset ${what}?`} className="flex gap-2">
      <button type="button" autoFocus onClick={() => setAsking(false)} className={btn}>
        Keep
      </button>
      <button
        type="button"
        onClick={() => {
          setAsking(false);
          onReset();
        }}
        className={`${btn} border-love/40 text-love hover:border-love hover:bg-love hover:text-panel`}
      >
        Yes, reset
      </button>
    </span>
  );
}
