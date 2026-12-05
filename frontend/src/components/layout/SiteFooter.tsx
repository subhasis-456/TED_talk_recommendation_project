import { Link } from "@tanstack/react-router";

import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-paper">
      <div className="container-editorial grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            A personalised TED Talks discovery experience built around content-based
            recommendations. This preview runs entirely on clearly labelled sample data.
          </p>
        </div>
        <div>
          <h2 className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-foreground">
            Navigate
          </h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/talks" className="hover:text-primary">Explore Talks</Link></li>
            <li><Link to="/recommendations" className="hover:text-primary">Recommendations</Link></li>
            <li><Link to="/about" className="hover:text-primary">How it works</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-foreground">
            Note
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Independent project, not affiliated with or endorsed by TED. Talk links open the
            official pages on{" "}
            <a
              href="https://www.ted.com"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2 hover:text-primary"
            >
              ted.com
            </a>
            .
          </p>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="container-editorial py-5 text-xs text-muted-foreground">
          © {new Date().getFullYear()} TED Discover · Sample data preview
        </p>
      </div>
    </footer>
  );
}
