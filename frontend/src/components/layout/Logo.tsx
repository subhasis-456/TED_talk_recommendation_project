import { Link } from "@tanstack/react-router";

export function Logo() {
  return (
    <Link
      to="/"
      className="group inline-flex items-center gap-2 rounded-sm"
      aria-label="TED Discover — home"
    >
      <span className="rounded-[3px] bg-primary px-1.5 py-0.5 font-sans text-sm font-black tracking-tight text-primary-foreground">
        TED
      </span>
      <span className="font-display text-xl font-medium tracking-tight text-foreground">
        Discover
      </span>
    </Link>
  );
}
