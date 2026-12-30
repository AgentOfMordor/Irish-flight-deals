import { useEffect } from 'react';
import { ArrowUpRight, Bookmark, ExternalLink, Trash2, X } from 'lucide-react';
import { CABINS, formatEur, getGoogleFlightsBookingUrl } from '../data/flights';
import { ResolvedFlightDeal } from '../types/flight';
import { RevPointsIcon } from './RevPointsMark';

interface WatchlistDrawerProps {
  open: boolean;
  savedDeals: ResolvedFlightDeal[];
  onClose: () => void;
  onInspect: (deal: ResolvedFlightDeal) => void;
  onRemove: (uid: string) => void;
  onClearAll: () => void;
}

export function WatchlistDrawer({
  open,
  savedDeals,
  onClose,
  onInspect,
  onRemove,
  onClearAll,
}: WatchlistDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const totalSavings = savedDeals.reduce((sum, d) => sum + d.savingsEur, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="watchlist-title"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/50 transition-opacity"
      />

      <div className="relative z-10 w-full max-w-md bg-white h-full overflow-y-auto border-l border-slate-200 flex flex-col">
        <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <h2 id="watchlist-title" className="font-display text-lg font-bold text-slate-950">
              Saved Watchlist
            </h2>
            <div className="text-xs text-slate-500 tabular-nums">
              {savedDeals.length} {savedDeals.length === 1 ? 'route' : 'routes'} saved
              {savedDeals.length > 0 && ` · ${formatEur(totalSavings)} combined savings vs 90d avg`}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close watchlist"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-500 hover:text-slate-950 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 flex-1">
          {savedDeals.length === 0 ? (
            <div className="py-12 text-center space-y-4">
              <div className="mx-auto w-11 h-11 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
                <Bookmark className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-base font-bold text-slate-950">
                  No flights saved yet
                </h3>
                <p className="text-sm text-slate-600 max-w-xs mx-auto leading-relaxed">
                  Bookmark any deal from Dublin, Cork, or Shannon to compare return fares and cabin upgrades side by side.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center px-4 py-2 min-h-[40px] text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
              >
                Browse Today’s Briefing
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="border border-slate-200 rounded-xl divide-y divide-slate-200">
                {savedDeals.map((deal) => {
                  const cabinLabel = CABINS.find((c) => c.id === deal.cabin)?.shortLabel ?? deal.cabin;
                  return (
                    <div key={deal.uid} className="p-4 space-y-2.5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="font-mono text-xs text-slate-500 tabular-nums">
                            {deal.origin} → {deal.destinationCode} · {cabinLabel} · {deal.editionId}
                          </div>
                          <div className="font-display text-base font-bold text-slate-950 truncate mt-0.5">
                            {deal.originCity} to {deal.destinationCity}
                          </div>
                          <div className="text-xs text-slate-600 mt-0.5">
                            {deal.airline} · {deal.outboundDate} – {deal.returnDate}
                          </div>
                          {deal.revPoints.available && deal.revPoints.pointsRequired && (
                            <div className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-blue-700 font-mono tabular-nums">
                              <RevPointsIcon className="w-3 h-3 shrink-0" />
                              <span>
                                {deal.revPoints.pointsRequired.toLocaleString('en-IE')} pts ·{' '}
                                {deal.revPoints.program}
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="text-right shrink-0">
                          <div className="font-mono text-lg font-semibold text-slate-950 tabular-nums">
                            {formatEur(deal.fareEur)}
                          </div>
                          <div className="font-mono text-xs text-emerald-700 tabular-nums">
                            {deal.savingsPct}% off
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <div className="flex items-center gap-4">
                          <a
                            href={getGoogleFlightsBookingUrl(deal)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
                          >
                            <span>Book flight</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>

                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onInspect(deal);
                            }}
                            className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-950 cursor-pointer"
                          >
                            <span>Inspect</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemove(deal.uid)}
                          className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-red-700 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onClearAll}
                  className="text-xs font-medium text-slate-500 hover:text-slate-900 underline underline-offset-4 cursor-pointer"
                >
                  Clear saved watchlist
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
