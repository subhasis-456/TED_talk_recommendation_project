import { Search, X } from "lucide-react";
import { useId } from "react";

import { cn } from "@/lib/utils";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: () => void;
  placeholder?: string;
  className?: string;
  size?: "md" | "lg";
}

export function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = "Search by title, speaker or idea…",
  className,
  size = "md",
}: SearchBarProps) {
  const id = useId();
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.();
      }}
      className={cn(
        "relative flex items-center rounded-md border border-input bg-card shadow-card transition-shadow focus-within:border-foreground/40 focus-within:shadow-lift",
        size === "lg" ? "h-14" : "h-12",
        className,
      )}
    >
      <label htmlFor={id} className="sr-only">
        Search talks
      </label>
      <Search className="pointer-events-none ml-4 size-5 shrink-0 text-muted-foreground" aria-hidden />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        className={cn(
          "h-full w-full min-w-0 bg-transparent px-3 text-foreground outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden",
          size === "lg" ? "text-base md:text-lg" : "text-base",
        )}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="mr-2 grid size-8 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <X className="size-4" />
        </button>
      )}
      {onSubmit && (
        <button
          type="submit"
          className="mr-1.5 h-[calc(100%-0.75rem)] rounded-[calc(var(--radius)-2px)] bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-deep"
        >
          Search
        </button>
      )}
    </form>
  );
}
