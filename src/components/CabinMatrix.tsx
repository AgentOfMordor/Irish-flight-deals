import { ArrowRight } from 'lucide-react';
import { AIRPORT_INFO, formatEur } from '../data/flights';
import { AirportFilter, CabinClass, CabinMeta, RegionId, ResolvedFlightDeal } from '../types/flight';
import { RevPointsIcon } from './RevPointsMark';

interface CabinMatrixRow {
  cabin: CabinClass;
  meta: CabinMeta;
  byRegion: Record<RegionId, ResolvedFlightDeal>;
  avgSavingsPct: number;
}

interface CabinMatrixProps {
  rows: CabinMatrixRow[];
  activeCabin: CabinClass;
  airportFilter: AirportFilter;
  onSelectCabin: (cabin: CabinClass) => void;
  onInspectDeal: (deal: ResolvedFlightDeal) => void;
}

export function CabinMatrix({
  rows,
  activeCabin,
  airportFilter,
  onSelectCabin,
  onInspectDeal,
}: CabinMatrixProps) {
  const scopeLabel =
    airportFilter === 'ALL'
      ? 'Dublin, Cork & Shannon combined'
      : `${AIRPORT_INFO[airportFilter].name} (${airportFilter}) departures`;

  return (
    <section
      id="cabin-guide"
      aria-labelledby="cabin-guide-heading"
      className="py-12 border-t border-slate-200 bg-white"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-xs font-medium text-slate-500">
              Cabin Class Breakdown · {scopeLabel}
            </div>
            <h2
              id="cabin-guide-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950"
            >
              04. Compare fares across every cabin tier
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
              Leading return value across Economy, Premium Economy, Business Class, and First &amp; Flagship. Select any fare to inspect full legs, or switch the entire briefing to that cabin.
            </p>
          </div>
        </div>

        {/* High-Density Tabular Comparison Grid */}
        <div className="border border-slate-200 rounded-xl overflow-x-auto bg-white">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th scope="col" className="py-3.5 px-5 w-[27%]">
                  Cabin Tier &amp; Typical Perks
                </th>
                <th scope="col" className="py-3.5 px-4 text-right w-[19%]">
                  Europe Lead
                </th>
                <th scope="col" className="py-3.5 px-4 text-right w-[19%]">
                  APAC Lead
                </th>
                <th scope="col" className="py-3.5 px-4 text-right w-[19%]">
                  Americas Lead
                </th>
                <th scope="col" className="py-3.5 px-5 text-right w-[16%]">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {rows.map((row) => {
                const isActive = row.cabin === activeCabin;
                return (
                  <tr
                    key={row.cabin}
                    className={`transition-colors ${
                      isActive ? 'bg-emerald-50/45' : 'hover:bg-slate-50/70'
                    }`}
                  >
                    <td className="py-4 px-5 align-top">
                      <div className="flex items-baseline gap-2">
                        <span className="font-display font-bold text-slate-950">
                          {row.meta.label}
                        </span>
                        {isActive && (
                          <span className="text-xs font-semibold text-emerald-700">
                            Active View
                          </span>
                        )}
                      </div>
                      <div className="mt-1 text-xs text-slate-500 leading-relaxed">
                        {row.meta.typicalPerks}
                      </div>
                      <div className="mt-1 font-mono text-xs text-emerald-700 tabular-nums">
                        Avg {row.avgSavingsPct}% below 90-day benchmark
                      </div>
                    </td>

                    {(['europe', 'apac', 'americas'] as RegionId[]).map((regionId) => {
                      const deal = row.byRegion[regionId];
                      return (
                        <td key={regionId} className="py-4 px-4 text-right align-top">
                          <button
                            type="button"
                            onClick={() => onInspectDeal(deal)}
                            className="group/cell inline-flex flex-col items-end text-right cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 rounded-xs"
                          >
                            <span className="font-mono text-base font-semibold text-slate-950 group-hover/cell:text-emerald-800 tabular-nums">
                              {formatEur(deal.fareEur)}
                            </span>
                            <span className="mt-0.5 inline-flex items-center gap-1 font-mono text-xs text-slate-600 tabular-nums">
                              {deal.revPoints.available && (
                                <span title={`Bookable with RevPoints (${deal.revPoints.program})`}>
                                  <RevPointsIcon className="w-3 h-3 text-blue-600 shrink-0" />
                                </span>
                              )}
                              <span>
                                {deal.origin} → {deal.destinationCode}
                              </span>
                            </span>
                            <span className="mt-0.5 text-xs text-emerald-700 tabular-nums">
                              {deal.savingsPct}% off · {deal.destinationCity}
                            </span>
                          </button>
                        </td>
                      );
                    })}

                    <td className="py-4 px-5 text-right align-middle">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectCabin(row.cabin);
                          const topEl = document.getElementById('europe');
                          topEl?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-700 ${
                          isActive
                            ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                            : 'bg-white border border-slate-200 text-slate-800 hover:border-slate-400'
                        }`}
                      >
                        <span>{isActive ? 'Viewing' : `View ${row.meta.shortLabel}`}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
