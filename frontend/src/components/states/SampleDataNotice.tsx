import { FlaskConical } from "lucide-react";

import { DATA_SOURCE } from "@/lib/api/client";
import { cn } from "@/lib/utils";

interface SampleDataNoticeProps {
  children?: React.ReactNode;
  className?: string;
  compact?: boolean;
}

/** Makes it explicit when the interface shows bundled sample data. */
export function SampleDataNotice({ children, className, compact }: SampleDataNoticeProps) {
  if (DATA_SOURCE !== "sample") return null;
  if (compact) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary-soft px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-primary-deep",
          className,
        )}
      >
        <FlaskConical className="size-3.5" aria-hidden />
        Sample data
      </span>
    );
  }
  return (
    <aside
      aria-label="Sample data notice"
      className={cn(
        "flex gap-3 rounded-md border border-primary/25 bg-primary-soft/60 px-4 py-3 text-sm text-foreground",
        className,
      )}
    >
      <FlaskConical className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
      <p className="leading-relaxed">
        {children ?? (
          <>
            <strong className="font-semibold">Sample data.</strong> This preview uses a small,
            hand-written catalogue of TED Talks. Connect the recommendation API to load the full
            dataset.
          </>
        )}
      </p>
    </aside>
  );
}
