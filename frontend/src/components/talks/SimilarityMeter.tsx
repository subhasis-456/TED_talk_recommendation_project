interface SimilarityMeterProps {
  value: number;
  label?: string;
}

/** Visualises a 0–1 cosine similarity score. */
export function SimilarityMeter({ value, label = "Similarity" }: SimilarityMeterProps) {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100);
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-4 text-xs">
        <span className="font-medium uppercase tracking-[0.12em] text-muted-foreground">
          {label}
        </span>
        <span className="font-display text-lg tabular-nums text-foreground">
          {value.toFixed(2)}
        </span>
      </div>
      <div
        role="meter"
        aria-valuemin={0}
        aria-valuemax={1}
        aria-valuenow={value}
        aria-label={`${label} score ${value.toFixed(2)} out of 1`}
        className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
      >
        <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
