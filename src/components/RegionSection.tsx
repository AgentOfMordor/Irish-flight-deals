import { useState } from 'react';
import { ArrowUpRight, Bookmark, Check, Compass, ExternalLink } from 'lucide-react';
import { AIRPORT_INFO, CABINS, formatEur, getGoogleFlightsBookingUrl } from '../data/flights';
import { AirportFilter, CabinClass, RegionMeta, ResolvedFlightDeal, SortMode } from '../types/flight';
import { RevPointsCornerRibbon, RevPointsIcon } from './RevPointsMark';

interface RegionSectionProps {
  region: RegionMeta;
  deals: ResolvedFlightDeal[];
  cabinClass: CabinClass;
  airportFilter: AirportFilter;
  sortMode: SortMode;
  bestOfBestUid: string;
  savedUids: Set<string>;
  onInspect: (deal: ResolvedFlightDeal) => void;
  onToggleSave: (deal: ResolvedFlightDeal) => void;
}

export function RegionSection({
  region,
  deals,
  cabinClass,
  airportFilter,
  sortMode,
  bestOfBestUid,
  savedUids,
  onInspect,
  onToggleSave,
}: RegionSectionProps) {
  const [imgError, setImgError] = useState(false);

  const cabinLabel = CABINS.find((c) => c.id === cabinClass)?.label ?? 'Economy';
  const leadFare = deals.length > 0 ? Math.min(...deals.map((d) => d.fareEur)) : 0;
  const avgSavingsPct =
    deals.length > 0
      ? Math.round(deals.reduce((sum, d) => sum + d.savingsPct, 0) / deals.length)
      : 0;
  const directCount = deals.filter((d) => d.stops === 0).length;

  return (
    <section
      id={region.id}
      aria-labelledby={`${region.id}-heading`}
      className="py-10 sm:py-12 border-t border-slate-200 first:border-t-0"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
        {/* Editorial Regional Header + Photography Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <div className="text-xs font-medium text-slate-500">
                <span>Top 3 {sortMode === 'value' ? 'Best Value' : 'Lowest Fare'}</span>
                <span aria-hidden="true" className="mx-2 text-slate-300">·</span>
                <span>{cabinLabel}</span>
                <span aria-hidden="true" className="mx-2 text-slate-300">·</span>
                <span>
                  {airportFilter === 'ALL'
                    ? 'DUB, ORK & SNN'
                    : `${AIRPORT_INFO[airportFilter].city} (${airportFilter})`}
                </span>
              </div>

              <h2
                id={`${region.id}-heading`}
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950"
              >
                {region.indexLabel}. {region.title}
              </h2>

              <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
                {region.subtitle}
              </p>
            </div>

            {/* Clean Unboxed Quantitative Summary Strip */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200">
              <div>
                <div className="text-xs text-slate-500">Lead Return Fare</div>
                <div className="mt-0.5 font-mono text-lg sm:text-xl font-semibold text-slate-950 tabular-nums">
                  {formatEur(leadFare)}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Avg Savings vs 90d</div>
                <div className="mt-0.5 font-mono text-lg sm:text-xl font-semibold text-emerald-700 tabular-nums">
                  {avgSavingsPct}% off
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Direct Departures</div>
                <div className="mt-0.5 font-mono text-lg sm:text-xl font-semibold text-slate-950 tabular-nums">
                  {directCount} of {deals.length}
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 columns: Editorial 16:9 Destination Visual */}
          <div className="lg:col-span-5">
            <div className="relative h-44 sm:h-52 lg:h-full min-h-[176px] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-900">
              {!imgError ? (
                <img
                  src={region.imageUrl}
                  alt={region.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-slate-800 via-slate-900 to-emerald-950 flex flex-col items-center justify-center gap-2 text-slate-300 p-4">
                  <Compass className="w-7 h-7 text-emerald-400" aria-hidden="true" />
                  <span className="font-display text-sm font-semibold">{region.title}</span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent"
              />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-slate-100">
                <span className="font-medium">{region.imageCaption}</span>
                <span className="font-mono text-slate-300 tabular-nums">Top 3 Picks</span>
              </div>
            </div>
          </div>
        </div>

        {/* Single-Elevation Flight Ledger (Top 3 Cheapest & Best Value Deals) */}
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden">
          {deals.map((deal, idx) => {
            const rank = idx + 1;
            const isSaved = savedUids.has(deal.uid);
            const isOverallChampion = deal.uid === bestOfBestUid;

            return (
              <article
                key={deal.uid}
                className="relative overflow-hidden group p-5 sm:p-6 pr-6 lg:pr-14 hover:bg-slate-50/80 transition-colors"
              >
                {deal.revPoints.available && <RevPointsCornerRibbon variant="row" />}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                  {/* Column 1: Rank + Route Identity */}
                  <div className="lg:col-span-5 flex items-start gap-4">
                    <div
                      className={`font-mono text-sm font-semibold tabular-nums pt-0.5 shrink-0 ${
                        rank === 1 ? 'text-emerald-700' : 'text-slate-400'
                      }`}
                    >
                      0{rank}
                    </div>

                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <span className="font-mono text-sm font-semibold text-slate-950 tabular-nums">
                          {deal.origin} → {deal.destinationCode}
                        </span>
                        {isOverallChampion ? (
                          <span className="text-xs font-semibold text-emerald-700">
                            Best of the Best
                          </span>
                        ) : rank === 1 ? (
                          <span className="text-xs font-medium text-emerald-700">
                            {sortMode === 'value' ? `${region.title} Value Leader` : `${region.title} Lowest Fare`}
                          </span>
                        ) : null}
                      </div>

                      <h3 className="font-display text-lg sm:text-xl font-bold text-slate-950 leading-snug">
                        <button
                          type="button"
                          onClick={() => onInspect(deal)}
                          className="text-left hover:text-emerald-800 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 rounded-xs"
                        >
                          {deal.originCity} to {deal.destinationCity}
                        </button>
                      </h3>

                      <div className="text-xs sm:text-sm text-slate-600">
                        <span>{deal.airline}</span>
                        {deal.partnerAirline && <span> + {deal.partnerAirline}</span>}
                        <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>
                        <span>{deal.productName}</span>
                      </div>
                    </div>
                  </div>

                  {/* Column 2: Flight Schedule, Stops, Travel Window & Perks */}
                  <div className="lg:col-span-4 space-y-1.5 lg:border-l lg:border-slate-100 lg:pl-5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-sm font-mono tabular-nums text-slate-900">
                      <span className="font-medium">
                        {deal.stops === 0 ? 'Direct' : `1 stop via ${deal.stopAirport}`}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">/</span>
                      <span>{deal.totalDuration}</span>
                      <span aria-hidden="true" className="text-slate-300">/</span>
                      <span>
                        {deal.outboundDate} – {deal.returnDate}
                      </span>
                    </div>

                    <div className="text-xs text-slate-500 leading-relaxed">
                      <span>{deal.baggage}</span>
                      <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>
                      <span>{deal.seatPitch}</span>
                      {deal.loungeAccess && (
                        <>
                          <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>
                          <span className="text-slate-700 font-medium">Lounge included</span>
                        </>
                      )}
                      {deal.usPreclearance && (
                        <>
                          <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>
                          <span className="text-emerald-700 font-medium">US Preclearance</span>
                        </>
                      )}
                    </div>

                    {deal.revPoints.available && deal.revPoints.pointsRequired && (
                      <div className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 tabular-nums">
                        <RevPointsIcon className="w-3.5 h-3.5 shrink-0" />
                        <span className="font-mono">
                          {deal.revPoints.pointsRequired.toLocaleString('en-IE')} RevPoints +{' '}
                          {formatEur(deal.revPoints.taxesEur ?? 0)}
                        </span>
                        <span aria-hidden="true" className="text-blue-300">·</span>
                        <span>{deal.revPoints.program}</span>
                      </div>
                    )}
                  </div>

                  {/* Column 3: Fare, Savings vs 90d & Actions */}
                  <div className="lg:col-span-3 flex flex-row lg:flex-col items-center lg:items-end justify-between gap-3 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                    <div className="lg:text-right">
                      <div className="flex items-baseline lg:justify-end gap-2">
                        <span className="font-mono text-2xl font-semibold text-slate-950 tabular-nums">
                          {formatEur(deal.fareEur)}
                        </span>
                        <span className="font-mono text-xs text-slate-400 line-through tabular-nums">
                          {formatEur(deal.typicalFareEur)}
                        </span>
                      </div>
                      <div className="text-xs font-medium text-emerald-700 tabular-nums">
                        Save {formatEur(deal.savingsEur)} · {deal.savingsPct}% below avg
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleSave(deal)}
                        aria-label={
                          isSaved
                            ? `Remove ${deal.origin} to ${deal.destinationCity} from watchlist`
                            : `Save ${deal.origin} to ${deal.destinationCity} to watchlist`
                        }
                        className={`inline-flex items-center justify-center w-10 h-10 rounded-lg border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-700 ${
                          isSaved
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                            : 'bg-white border-slate-200 text-slate-600 hover:text-slate-950 hover:border-slate-300'
                        }`}
                      >
                        {isSaved ? (
                          <Check className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Bookmark className="w-4 h-4" aria-hidden="true" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onInspect(deal)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs sm:text-sm font-medium text-slate-800 bg-white border border-slate-200 hover:border-slate-400 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-700"
                      >
                        <span>Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                      </button>

                      <a
                        href={getGoogleFlightsBookingUrl(deal)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Book ${deal.originCity} to ${deal.destinationCity} with ${deal.airline}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs sm:text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                      >
                        <span>Book</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
