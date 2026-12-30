import { useState } from 'react';
import { ArrowRight, Bookmark, Check, ExternalLink, Plane } from 'lucide-react';
import {
  AIRPORT_INFO,
  CABINS,
  HERO_BANNER_IMAGE,
  formatEur,
  getGoogleFlightsBookingUrl,
} from '../data/flights';
import { AirportFilter, CabinClass, DailyEdition, ResolvedFlightDeal } from '../types/flight';
import { RevPointsCornerRibbon, RevPointsIcon } from './RevPointsMark';

interface BestOfTheBestBannerProps {
  deal: ResolvedFlightDeal;
  edition: DailyEdition;
  airportFilter: AirportFilter;
  cabinClass: CabinClass;
  revPointsOnly: boolean;
  isSaved: boolean;
  onInspect: (deal: ResolvedFlightDeal) => void;
  onToggleSave: (deal: ResolvedFlightDeal) => void;
  onResetFilters: () => void;
}

export function BestOfTheBestBanner({
  deal,
  edition,
  airportFilter,
  cabinClass,
  revPointsOnly,
  isSaved,
  onInspect,
  onToggleSave,
  onResetFilters,
}: BestOfTheBestBannerProps) {
  const [imgError, setImgError] = useState(false);

  const cabinLabel = CABINS.find((c) => c.id === cabinClass)?.label ?? 'Economy';
  const scopeLabel =
    airportFilter === 'ALL'
      ? 'All Irish Airports (DUB · ORK · SNN)'
      : `${AIRPORT_INFO[airportFilter].name} (${airportFilter})`;
  const isFiltered = airportFilter !== 'ALL' || cabinClass !== 'economy' || revPointsOnly;

  return (
    <section id="top-pick" aria-label="Best of the Best Flight Value Alert" className="pt-6 sm:pt-8">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-slate-950 text-white">
          {/* Angled RevPoints Corner Banner */}
          {deal.revPoints.available && <RevPointsCornerRibbon variant="hero" />}

          {/* Editorial Photographic Backdrop with Fallback */}
          {!imgError ? (
            <img
              src={HERO_BANNER_IMAGE}
              alt="Aircraft wing flying over the Irish Atlantic coastline at early morning light"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
            />
          ) : (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950/60 flex items-center justify-end pr-16 opacity-70"
            >
              <Plane className="w-48 h-48 text-slate-800/40" />
            </div>
          )}

          {/* Measured Contrast Scrim (>= 4.5:1 text legibility across all frames) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/85 to-slate-950/60"
          />

          <div className="relative z-10 p-6 sm:p-8 lg:p-10">
            {/* Top Alert Metadata Line — Unboxed inline typography, zero pills */}
            <div
              className={`flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/12 text-xs sm:text-sm ${
                deal.revPoints.available ? 'pr-20 sm:pr-24' : ''
              }`}
            >
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-slate-200 tracking-[0.01em]">
                <span className="font-semibold text-emerald-400">Best of the Best Alert</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span>{edition.fullDate}</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span className="text-slate-300">{scopeLabel}</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span className="text-slate-300">{cabinLabel}</span>
                {revPointsOnly && (
                  <>
                    <span aria-hidden="true" className="text-slate-500">·</span>
                    <span className="text-blue-300 font-medium">RevPoints Eligible</span>
                  </>
                )}
              </div>

              {isFiltered && (
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="text-xs font-medium text-emerald-300 hover:text-emerald-200 underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Reset to All Ireland Economy
                </button>
              )}
            </div>

            {/* Main Hero Split: Route & Editorial Value Story vs Return Fare Callout */}
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="font-mono text-sm sm:text-base font-medium tracking-wide text-emerald-300 tabular-nums">
                    {deal.origin} → {deal.destinationCode}
                  </span>
                  <span className="text-xs sm:text-sm text-slate-300">
                    {deal.airline}
                    {deal.partnerAirline ? ` + ${deal.partnerAirline}` : ''}
                    <span aria-hidden="true" className="mx-2 text-slate-500">·</span>
                    {deal.productName}
                  </span>
                </div>

                <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-tight text-white max-w-2xl">
                  {deal.originCity} to {deal.destinationCity} for {formatEur(deal.fareEur)} return
                </h1>

                <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                  {deal.editorialNote}
                </p>

                {/* Inline Key Itinerary Facts — Unboxed with typographic separators */}
                <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-slate-300 font-mono tabular-nums">
                  <span>{deal.stops === 0 ? 'Direct' : `1 stop (${deal.stopAirport})`}</span>
                  <span aria-hidden="true" className="text-slate-600">/</span>
                  <span>{deal.totalDuration}</span>
                  <span aria-hidden="true" className="text-slate-600">/</span>
                  <span>
                    {deal.outboundDate} – {deal.returnDate} ({deal.tripNights} nights)
                  </span>
                  <span aria-hidden="true" className="text-slate-600">/</span>
                  <span className="font-sans text-slate-200">{deal.baggage}</span>
                  {deal.usPreclearance && (
                    <>
                      <span aria-hidden="true" className="text-slate-600">/</span>
                      <span className="font-sans text-emerald-300 font-medium">US Preclearance</span>
                    </>
                  )}
                </div>
              </div>

              {/* Right Column: Price Benchmark & Single Primary CTA */}
              <div className="lg:col-span-4 lg:text-right flex flex-col lg:items-end justify-between gap-5 pt-4 lg:pt-0 border-t lg:border-t-0 border-white/12">
                <div>
                  <div className="text-xs text-slate-300 tracking-[0.01em]">
                    Return fare · {cabinLabel}
                  </div>
                  <div className="mt-1 flex items-baseline lg:justify-end gap-3">
                    <span className="font-mono text-4xl sm:text-5xl font-semibold text-white tabular-nums tracking-tight">
                      {formatEur(deal.fareEur)}
                    </span>
                    <span className="font-mono text-base text-slate-400 line-through tabular-nums">
                      {formatEur(deal.typicalFareEur)}
                    </span>
                  </div>
                  <div className="mt-1.5 text-sm font-medium text-emerald-400 tabular-nums">
                    Save {formatEur(deal.savingsEur)} ({deal.savingsPct}% below 90-day avg)
                  </div>
                  {deal.revPoints.available && deal.revPoints.pointsRequired && (
                    <div className="mt-2 inline-flex items-center lg:justify-end gap-1.5 text-xs text-blue-300 font-mono tabular-nums">
                      <RevPointsIcon className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        Or {deal.revPoints.pointsRequired.toLocaleString('en-IE')} pts +{' '}
                        {formatEur(deal.revPoints.taxesEur ?? 0)} ({deal.revPoints.program})
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={getGoogleFlightsBookingUrl(deal)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Book ${deal.originCity} to ${deal.destinationCity} for ${formatEur(deal.fareEur)} return`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-600 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                  >
                    <span>Book Flight</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onInspect(deal)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-medium text-slate-100 bg-white/10 hover:bg-white/18 border border-white/15 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>Inspect Fare</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleSave(deal)}
                    aria-label={isSaved ? 'Remove top pick from watchlist' : 'Save top pick to watchlist'}
                    className="inline-flex items-center justify-center w-11 h-11 text-slate-100 bg-white/10 hover:bg-white/18 border border-white/15 rounded-lg transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {isSaved ? (
                      <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Bookmark className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
