import { useEffect, useState } from 'react';
import { Bookmark, Check, Copy, ExternalLink, Link2, X } from 'lucide-react';
import {
  AIRPORT_INFO,
  CABINS,
  formatEur,
  getAirlineDirectUrl,
  getGoogleFlightsBookingUrl,
} from '../data/flights';
import { CabinClass, ResolvedFlightDeal } from '../types/flight';
import { RevPointsIcon } from './RevPointsMark';

interface FareDetailDrawerProps {
  deal: ResolvedFlightDeal | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (deal: ResolvedFlightDeal) => void;
  onSwitchCabinOnRoute: (routeId: string, cabin: CabinClass) => void;
}

export function FareDetailDrawer({
  deal,
  isSaved,
  onClose,
  onToggleSave,
  onSwitchCabinOnRoute,
}: FareDetailDrawerProps) {
  const [copied, setCopied] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    setCopied(false);
    setCopiedLink(false);
  }, [deal?.uid]);

  useEffect(() => {
    if (!deal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [deal, onClose]);

  if (!deal) return null;

  const cabinLabel = CABINS.find((c) => c.id === deal.cabin)?.label ?? deal.cabin;
  const originInfo = AIRPORT_INFO[deal.origin];

  // Position markers along 90-day price range
  const rangeSpan = Math.max(1, deal.peak90dEur - deal.low90dEur);
  const currentPosPct = Math.min(
    100,
    Math.max(0, ((deal.fareEur - deal.low90dEur) / rangeSpan) * 100)
  );
  const typicalPosPct = Math.min(
    100,
    Math.max(0, ((deal.typicalFareEur - deal.low90dEur) / rangeSpan) * 100)
  );

  const handleCopyBrief = async () => {
    const summary = [
      `ÉireFare Daily Pick: ${deal.origin} → ${deal.destinationCode} (${deal.originCity} to ${deal.destinationCity})`,
      `Return Fare: ${formatEur(deal.fareEur)} in ${cabinLabel} (${deal.productName}) — Save ${formatEur(deal.savingsEur)} (${deal.savingsPct}% below 90-day avg of ${formatEur(deal.typicalFareEur)})`,
      `Carrier: ${deal.airline}${deal.partnerAirline ? ` + ${deal.partnerAirline}` : ''}`,
      `Dates: ${deal.outboundDate} – ${deal.returnDate} (${deal.tripNights} nights)`,
      `Outbound: ${deal.outbound.flightNumber} · ${deal.outbound.departTime}–${deal.outbound.arriveTime}${deal.outbound.nextDayArrival ? ' (+1d)' : ''} · ${deal.outbound.duration}${deal.outbound.layover ? ` · ${deal.outbound.layover}` : ' · Direct'}`,
      `Return: ${deal.inbound.flightNumber} · ${deal.inbound.departTime}–${deal.inbound.arriveTime}${deal.inbound.nextDayArrival ? ' (+1d)' : ''} · ${deal.inbound.duration}${deal.inbound.layover ? ` · ${deal.inbound.layover}` : ' · Direct'}`,
      `Included: ${deal.baggage} · ${deal.seatPitch}${deal.usPreclearance ? ' · US Preclearance' : ''}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const googleFlightsUrl = getGoogleFlightsBookingUrl(deal);
  const airlineDirectUrl = getAirlineDirectUrl(deal.airline);

  const handleCopyBookingLink = async () => {
    try {
      await navigator.clipboard.writeText(googleFlightsUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fare-drawer-title"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 z-0 bg-slate-950/50 transition-opacity"
      />

      {/* Drawer Surface */}
      <div className="relative z-10 w-full max-w-xl bg-white h-full overflow-y-auto border-l border-slate-200 flex flex-col">
        {/* Top Bar */}
        <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="font-mono text-xs font-medium text-emerald-700 tabular-nums">
              {deal.origin} → {deal.destinationCode} · {cabinLabel}
            </div>
            <h2
              id="fare-drawer-title"
              className="font-display text-lg font-bold text-slate-950 truncate"
            >
              {deal.originCity} to {deal.destinationCity}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close fare details"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-500 hover:text-slate-950 hover:bg-slate-100 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 space-y-8 flex-1">
          {/* Price & Value Summary */}
          <div className="space-y-4">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <div className="text-xs text-slate-500">Return Fare · {deal.productName}</div>
                <div className="mt-1 flex items-baseline gap-2.5">
                  <span className="font-mono text-4xl font-semibold text-slate-950 tabular-nums">
                    {formatEur(deal.fareEur)}
                  </span>
                  <span className="font-mono text-sm text-slate-400 line-through tabular-nums">
                    {formatEur(deal.typicalFareEur)}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="font-mono text-sm font-semibold text-emerald-700 tabular-nums">
                  Save {formatEur(deal.savingsEur)}
                </div>
                <div className="text-xs text-slate-500 tabular-nums">
                  {deal.savingsPct}% below 90-day avg
                </div>
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">{deal.editorialNote}</p>

            {/* Booking Links & Secondary Actions */}
            <div className="space-y-3 pt-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={googleFlightsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                >
                  <span>Book on Google Flights</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={airlineDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] text-sm font-medium text-slate-900 bg-white border border-slate-300 hover:border-slate-500 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                >
                  <span>{deal.airline} Direct</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-0.5">
                <button
                  type="button"
                  onClick={() => onToggleSave(deal)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-slate-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isSaved ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                      <span className="text-emerald-700 font-semibold">Saved to Watchlist</span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                      <span>Save to Watchlist</span>
                    </>
                  )}
                </button>

                <span aria-hidden="true" className="text-slate-300">·</span>

                <button
                  type="button"
                  onClick={handleCopyBookingLink}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-slate-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                      <span className="text-emerald-700 font-semibold">Copied Booking Link</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                      <span>Copy Booking Link</span>
                    </>
                  )}
                </button>

                <span aria-hidden="true" className="text-slate-300">·</span>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-slate-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                      <span className="text-emerald-700 font-semibold">Copied Summary</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                      <span>Copy Itinerary Brief</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed">
                {deal.isLiveFare
                  ? `Live daily snapshot (${deal.outboundIso} – ${deal.returnIso}). Final seat pricing is confirmed at booking.`
                  : 'Reference fare estimate. Add your free SERPAPI_API_KEY (see DAILY_SYNC_SETUP.md) to enable Live daily snapshot syncing.'}
              </p>
            </div>
          </div>

          {/* RevPoints Redemption Breakdown */}
          <div className="pt-6 border-t border-slate-200 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="inline-flex items-center gap-2 font-display text-base font-bold text-slate-950">
                <RevPointsIcon
                  className={`w-4 h-4 ${
                    deal.revPoints.available ? 'text-blue-600' : 'text-slate-400'
                  }`}
                />
                <span>Revolut RevPoints</span>
              </h3>
              <span
                className={`text-xs font-semibold ${
                  deal.revPoints.available ? 'text-blue-700' : 'text-slate-500'
                }`}
              >
                {deal.revPoints.available ? 'Available (1:1 Transfer)' : 'Cash Fare Only'}
              </span>
            </div>

            {deal.revPoints.available && deal.revPoints.pointsRequired ? (
              <div className="space-y-2">
                <dl className="grid grid-cols-3 gap-4 py-3 border-y border-slate-100 text-xs">
                  <div>
                    <dt className="text-slate-500">Est. Return Points</dt>
                    <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-950 tabular-nums">
                      {deal.revPoints.pointsRequired.toLocaleString('en-IE')} pts
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Taxes &amp; Fees</dt>
                    <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-950 tabular-nums">
                      {formatEur(deal.revPoints.taxesEur ?? 0)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Point Value</dt>
                    <dd className="mt-0.5 font-mono text-sm font-semibold text-blue-700 tabular-nums">
                      {deal.revPoints.centsPerPoint}c / pt
                    </dd>
                  </div>
                </dl>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Transfer RevPoints 1:1 to{' '}
                  <span className="font-medium text-slate-900">{deal.revPoints.program}</span>{' '}
                  inside the Revolut app before booking reward seats on {deal.airline}.
                </p>
              </div>
            ) : (
              <p className="text-xs text-slate-600 leading-relaxed">
                {deal.airline}
                {deal.partnerAirline ? ` (${deal.partnerAirline})` : ''} is not a direct Revolut
                RevPoints transfer partner in Ireland. Book with cash for this fare.
              </p>
            )}
          </div>

          {/* 90-Day Fare Benchmark Ruler */}
          <div className="pt-6 border-t border-slate-200 space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-display text-base font-bold text-slate-950">
                90-Day Price Benchmark
              </h3>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                {(deal.centsPerKm * 100).toFixed(1)}c / km return
              </span>
            </div>

            <div className="pt-5 pb-2">
              <div className="relative h-2 bg-slate-100 rounded-full">
                {/* Highlighted discount zone between today's fare and typical average */}
                <div
                  className="absolute top-0 bottom-0 bg-emerald-200 rounded-full"
                  style={{
                    left: `${Math.min(currentPosPct, typicalPosPct)}%`,
                    width: `${Math.abs(typicalPosPct - currentPosPct)}%`,
                  }}
                />
                {/* Typical average marker */}
                <div
                  className="absolute -top-1.5 w-0.5 h-5 bg-slate-400"
                  style={{ left: `${typicalPosPct}%` }}
                  title={`90-day typical average: ${formatEur(deal.typicalFareEur)}`}
                />
                {/* Today's deal marker */}
                <div
                  className="absolute -top-1.5 -translate-x-1/2 w-5 h-5 rounded-full bg-emerald-700 border-2 border-white shadow-xs"
                  style={{ left: `${currentPosPct}%` }}
                  title={`Today's fare: ${formatEur(deal.fareEur)}`}
                />
              </div>

              <div className="mt-3 grid grid-cols-3 text-xs font-mono tabular-nums">
                <div>
                  <div className="text-slate-400 font-sans">90d Low</div>
                  <div className="text-slate-900 font-medium">{formatEur(deal.low90dEur)}</div>
                </div>
                <div className="text-center">
                  <div className="text-slate-400 font-sans">90d Typical</div>
                  <div className="text-slate-900 font-medium">{formatEur(deal.typicalFareEur)}</div>
                </div>
                <div className="text-right">
                  <div className="text-slate-400 font-sans">90d Peak</div>
                  <div className="text-slate-900 font-medium">{formatEur(deal.peak90dEur)}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Outbound & Return Flight Schedule */}
          <div className="pt-6 border-t border-slate-200 space-y-4">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-display text-base font-bold text-slate-950">
                Sample Itinerary ({deal.tripNights} nights)
              </h3>
              <span className="text-xs text-slate-500">
                {originInfo.name}
              </span>
            </div>

            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl">
              {/* Outbound */}
              <div className="p-4 space-y-1.5">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-medium text-slate-700">
                    Outbound · {deal.outboundDate}
                  </span>
                  <span className="font-mono tabular-nums">{deal.outbound.flightNumber}</span>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <div className="font-mono text-base font-semibold text-slate-950 tabular-nums">
                    {deal.outbound.departTime} {deal.origin} → {deal.outbound.arriveTime}{' '}
                    {deal.destinationCode}
                    {deal.outbound.nextDayArrival && (
                      <span className="ml-1 text-xs font-normal text-slate-500">+1d</span>
                    )}
                  </div>
                  <div className="font-mono text-xs text-slate-600 tabular-nums">
                    {deal.outbound.duration}
                  </div>
                </div>
                <div className="text-xs text-slate-500">
                  <span>{deal.outbound.aircraft}</span>
                  <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>
                  <span>{deal.outbound.layover ?? 'Non-stop service'}</span>
                </div>
              </div>

              {/* Inbound */}
              <div className="p-4 space-y-1.5">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-medium text-slate-700">
                    Return · {deal.returnDate}
                  </span>
                  <span className="font-mono tabular-nums">{deal.inbound.flightNumber}</span>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <div className="font-mono text-base font-semibold text-slate-950 tabular-nums">
                    {deal.inbound.departTime} {deal.destinationCode} → {deal.inbound.arriveTime}{' '}
                    {deal.origin}
                    {deal.inbound.nextDayArrival && (
                      <span className="ml-1 text-xs font-normal text-slate-500">+1d</span>
                    )}
                  </div>
                  <div className="font-mono text-xs text-slate-600 tabular-nums">
                    {deal.inbound.duration}
                  </div>
                </div>
                <div className="text-xs text-slate-500">
                  <span>{deal.inbound.aircraft}</span>
                  <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>
                  <span>{deal.inbound.layover ?? 'Non-stop service'}</span>
                </div>
              </div>
            </div>

            {/* Included Cabin Details */}
            <dl className="grid grid-cols-2 gap-x-6 gap-y-3 pt-1 text-sm">
              <div>
                <dt className="text-xs text-slate-500">Baggage Allowance</dt>
                <dd className="mt-0.5 font-medium text-slate-900">{deal.baggage}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Seat &amp; Pitch</dt>
                <dd className="mt-0.5 font-medium text-slate-900">{deal.seatPitch}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Ticket Rules</dt>
                <dd className="mt-0.5 font-medium text-slate-900">{deal.flexibility}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Border &amp; Lounge</dt>
                <dd className="mt-0.5 font-medium text-slate-900">
                  {deal.usPreclearance ? 'US Preclearance' : 'Standard Immigration'}
                  {deal.loungeAccess ? ' · Lounge' : ''}
                </dd>
              </div>
            </dl>
          </div>

          {/* Compare All Cabin Classes on This Exact Route */}
          <div className="pt-6 border-t border-slate-200 space-y-3">
            <div>
              <h3 className="font-display text-base font-bold text-slate-950">
                Compare Cabin Classes on {deal.origin} → {deal.destinationCode}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Select any tier below to inspect its pricing and perks on this route.
              </p>
            </div>

            <div className="border border-slate-200 rounded-xl divide-y divide-slate-200">
              {CABINS.map((c) => {
                const offer = deal.allCabins[c.id];
                const isSelected = c.id === deal.cabin;
                const offerSavingsPct = Math.round(
                  ((offer.typicalFareEur - offer.fareEur) / offer.typicalFareEur) * 100
                );

                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onSwitchCabinOnRoute(deal.routeId, c.id)}
                    className={`w-full text-left px-4 py-3.5 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                      isSelected ? 'bg-emerald-50/70' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2">
                        <span className="text-sm font-semibold text-slate-950">{c.label}</span>
                        {isSelected && (
                          <span className="text-xs font-semibold text-emerald-700">Selected</span>
                        )}
                      </div>
                      <div className="text-xs text-slate-500 truncate mt-0.5">
                        {offer.productName} · {offer.baggage}
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="font-mono text-sm font-semibold text-slate-950 tabular-nums">
                        {formatEur(offer.fareEur)}
                      </div>
                      <div className="font-mono text-xs text-emerald-700 tabular-nums">
                        {offerSavingsPct}% off
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
