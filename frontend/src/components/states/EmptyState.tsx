import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      role="status"
      className={cn(
        "flex flex-col items-center rounded-lg border border-dashed border-border bg-paper/60 px-6 py-16 text-center",
        className,
      )}
    >
      {icon && (
        <div className="mb-5 grid size-12 place-items-center rounded-full bg-primary-soft text-primary [&_svg]:size-5">
          {icon}
        </div>
      )}
      <h2 className="font-display text-2xl text-foreground">{title}</h2>
      {description && (
        <div className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          {description}
        </div>
      )}
      {action && <div className="mt-6 flex flex-wrap justify-center gap-3">{action}</div>}
    </div>
  );
}
