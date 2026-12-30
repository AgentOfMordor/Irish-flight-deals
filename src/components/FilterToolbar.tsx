import { Calendar, ArrowUpDown } from 'lucide-react';
import { CABINS, DAILY_EDITIONS } from '../data/flights';
import { AirportFilter, CabinClass, EditionId, LiveFeedPayload, SortMode } from '../types/flight';
import { RevPointsIcon } from './RevPointsMark';

interface FilterToolbarProps {
  airport: AirportFilter;
  cabin: CabinClass;
  sortMode: SortMode;
  editionId: EditionId;
  revPointsOnly: boolean;
  liveFeed: LiveFeedPayload | null;
  onAirportChange: (airport: AirportFilter) => void;
  onCabinChange: (cabin: CabinClass) => void;
  onSortModeChange: (mode: SortMode) => void;
  onEditionChange: (editionId: EditionId) => void;
  onRevPointsOnlyChange: (value: boolean) => void;
}

const AIRPORT_OPTIONS: { value: AirportFilter; label: string }[] = [
  { value: 'ALL', label: 'All Ireland' },
  { value: 'DUB', label: 'Dublin (DUB)' },
  { value: 'ORK', label: 'Cork (ORK)' },
  { value: 'SNN', label: 'Shannon (SNN)' },
];

export function FilterToolbar({
  airport,
  cabin,
  sortMode,
  editionId,
  revPointsOnly,
  liveFeed,
  onAirportChange,
  onCabinChange,
  onSortModeChange,
  onEditionChange,
  onRevPointsOnlyChange,
}: FilterToolbarProps) {
  const activeEdition = DAILY_EDITIONS.find((e) => e.id === editionId) ?? DAILY_EDITIONS[0];
  const isLiveToday = editionId === DAILY_EDITIONS[0].id && liveFeed?.source === 'live';

  return (
    <section aria-label="Briefing filters" className="pt-6">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
          {/* Row 1: Departure Airport & Daily Edition */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Departure Airport Segmented Control */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
              <span className="text-xs font-medium text-slate-500 whitespace-nowrap shrink-0">
                Departure Airport
              </span>
              <div
                role="group"
                aria-label="Filter by Irish departure airport"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg"
              >
                {AIRPORT_OPTIONS.map((opt) => {
                  const active = airport === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => onAirportChange(opt.value)}
                      aria-pressed={active}
                      className={`px-3.5 py-2 min-h-[38px] text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-700 ${
                        active
                          ? 'bg-white text-slate-950 shadow-xs'
                          : 'text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Daily Edition Switcher */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 whitespace-nowrap shrink-0">
                <Calendar className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                <span>Briefing Edition</span>
              </span>
              <div
                role="group"
                aria-label="Select daily briefing edition"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg"
              >
                {DAILY_EDITIONS.map((ed) => {
                  const active = editionId === ed.id;
                  return (
                    <button
                      key={ed.id}
                      type="button"
                      onClick={() => onEditionChange(ed.id)}
                      aria-pressed={active}
                      className={`px-3 py-2 min-h-[38px] text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-700 ${
                        active
                          ? 'bg-white text-slate-950 shadow-xs'
                          : 'text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      {ed.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100" />

          {/* Row 2: Cabin Class Breakdown & Ranking Mode */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Cabin Class Segmented Control */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
              <span className="text-xs font-medium text-slate-500 whitespace-nowrap shrink-0">
                Cabin Class
              </span>
              <div
                role="group"
                aria-label="Select cabin class"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg"
              >
                {CABINS.map((c) => {
                  const active = cabin === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => onCabinChange(c.id)}
                      aria-pressed={active}
                      className={`px-3.5 py-2 min-h-[38px] text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-700 ${
                        active
                          ? 'bg-emerald-700 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      {c.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sort / Ranking Mode + RevPoints Toggle */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 whitespace-nowrap shrink-0">
                  <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                  <span>Rank</span>
                </span>
                <div
                  role="group"
                  aria-label="Ranking mode"
                  className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
                >
                  <button
                    type="button"
                    onClick={() => onSortModeChange('value')}
                    aria-pressed={sortMode === 'value'}
                    className={`px-3 py-2 min-h-[38px] text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-700 ${
                      sortMode === 'value'
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    Best Value
                  </button>
                  <button
                    type="button"
                    onClick={() => onSortModeChange('cheapest')}
                    aria-pressed={sortMode === 'cheapest'}
                    className={`px-3 py-2 min-h-[38px] text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-700 ${
                      sortMode === 'cheapest'
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    Lowest Fare
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onRevPointsOnlyChange(!revPointsOnly)}
                aria-pressed={revPointsOnly}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 ${
                  revPointsOnly
                    ? 'bg-blue-600 border-blue-600 text-white hover:bg-blue-700'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-blue-300 hover:text-blue-700'
                }`}
              >
                <RevPointsIcon className="w-4 h-4 shrink-0" />
                <span>RevPoints Only</span>
              </button>
            </div>
          </div>

          {/* Quiet Editorial Market Brief Note */}
          <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>{activeEdition.summaryNote}</span>
            <span className="font-mono tabular-nums text-slate-400">
              {isLiveToday && liveFeed
                ? `Live daily snapshot · ${liveFeed.editionDate} · EUR`
                : `Reference snapshot (${activeEdition.publishedTime}) · Daily sync ready`}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
