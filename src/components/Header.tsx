import { Bookmark } from 'lucide-react';

interface HeaderProps {
  watchlistCount: number;
  onOpenWatchlist: () => void;
}

export function Header({ watchlistCount, onOpenWatchlist }: HeaderProps) {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top-pick"
          className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700 rounded-sm"
        >
          ÉireFare
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Daily briefing sections"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <a
            href="#top-pick"
            className="hover:text-slate-950 hover:underline underline-offset-8 decoration-slate-300 transition-colors whitespace-nowrap shrink-0"
          >
            Top Pick
          </a>
          <a
            href="#europe"
            className="hover:text-slate-950 hover:underline underline-offset-8 decoration-slate-300 transition-colors whitespace-nowrap shrink-0"
          >
            Europe
          </a>
          <a
            href="#apac"
            className="hover:text-slate-950 hover:underline underline-offset-8 decoration-slate-300 transition-colors whitespace-nowrap shrink-0"
          >
            APAC
          </a>
          <a
            href="#americas"
            className="hover:text-slate-950 hover:underline underline-offset-8 decoration-slate-300 transition-colors whitespace-nowrap shrink-0"
          >
            Americas
          </a>
          <a
            href="#cabin-guide"
            className="hover:text-slate-950 hover:underline underline-offset-8 decoration-slate-300 transition-colors whitespace-nowrap shrink-0"
          >
            Cabin Matrix
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenWatchlist}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            <Bookmark className="w-4 h-4" aria-hidden="true" />
            <span>Watchlist</span>
            <span className="font-mono tabular-nums text-slate-300">({watchlistCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
