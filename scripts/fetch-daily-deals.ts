import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import type { CabinClass, LiveFareOverride, LiveFeedPayload } from '../src/types/flight';

interface RouteQueryTarget {
  routeId: string;
  origin: 'DUB' | 'ORK' | 'SNN';
  destination: string;
  region: 'europe' | 'apac' | 'americas';
  tripNights: number;
  offsetDays: number;
}

const ROUTE_TARGETS: RouteQueryTarget[] = [
  // Europe — DUB, ORK, SNN
  { routeId: 'dub-lis', origin: 'DUB', destination: 'LIS', region: 'europe', tripNights: 4, offsetDays: 28 },
  { routeId: 'dub-mxp', origin: 'DUB', destination: 'MXP', region: 'europe', tripNights: 3, offsetDays: 32 },
  { routeId: 'dub-vie', origin: 'DUB', destination: 'VIE', region: 'europe', tripNights: 3, offsetDays: 35 },
  { routeId: 'ork-fao', origin: 'ORK', destination: 'FAO', region: 'europe', tripNights: 4, offsetDays: 26 },
  { routeId: 'ork-ams', origin: 'ORK', destination: 'AMS', region: 'europe', tripNights: 3, offsetDays: 30 },
  { routeId: 'ork-fco', origin: 'ORK', destination: 'FCO', region: 'europe', tripNights: 4, offsetDays: 34 },
  { routeId: 'snn-opo', origin: 'SNN', destination: 'OPO', region: 'europe', tripNights: 4, offsetDays: 29 },
  { routeId: 'snn-cdg', origin: 'SNN', destination: 'CDG', region: 'europe', tripNights: 3, offsetDays: 33 },
  { routeId: 'snn-krk', origin: 'SNN', destination: 'KRK', region: 'europe', tripNights: 4, offsetDays: 37 },

  // APAC — DUB, ORK, SNN
  { routeId: 'dub-hnd', origin: 'DUB', destination: 'HND', region: 'apac', tripNights: 10, offsetDays: 45 },
  { routeId: 'dub-sin', origin: 'DUB', destination: 'SIN', region: 'apac', tripNights: 9, offsetDays: 48 },
  { routeId: 'dub-syd', origin: 'DUB', destination: 'SYD', region: 'apac', tripNights: 15, offsetDays: 52 },
  { routeId: 'ork-bkk', origin: 'ORK', destination: 'BKK', region: 'apac', tripNights: 11, offsetDays: 46 },
  { routeId: 'ork-nrt', origin: 'ORK', destination: 'NRT', region: 'apac', tripNights: 10, offsetDays: 50 },
  { routeId: 'ork-icn', origin: 'ORK', destination: 'ICN', region: 'apac', tripNights: 9, offsetDays: 54 },
  { routeId: 'snn-sin', origin: 'SNN', destination: 'SIN', region: 'apac', tripNights: 10, offsetDays: 47 },
  { routeId: 'snn-hnd', origin: 'SNN', destination: 'HND', region: 'apac', tripNights: 10, offsetDays: 51 },
  { routeId: 'snn-hkg', origin: 'SNN', destination: 'HKG', region: 'apac', tripNights: 9, offsetDays: 55 },

  // Americas — SNN, DUB, ORK
  { routeId: 'snn-bos', origin: 'SNN', destination: 'BOS', region: 'americas', tripNights: 6, offsetDays: 38 },
  { routeId: 'snn-jfk', origin: 'SNN', destination: 'JFK', region: 'americas', tripNights: 6, offsetDays: 41 },
  { routeId: 'snn-ord', origin: 'SNN', destination: 'ORD', region: 'americas', tripNights: 7, offsetDays: 44 },
  { routeId: 'dub-yyz', origin: 'DUB', destination: 'YYZ', region: 'americas', tripNights: 8, offsetDays: 40 },
  { routeId: 'dub-jfk', origin: 'DUB', destination: 'JFK', region: 'americas', tripNights: 6, offsetDays: 36 },
  { routeId: 'dub-sfo', origin: 'DUB', destination: 'SFO', region: 'americas', tripNights: 9, offsetDays: 43 },
  { routeId: 'ork-jfk', origin: 'ORK', destination: 'JFK', region: 'americas', tripNights: 6, offsetDays: 39 },
  { routeId: 'ork-bos', origin: 'ORK', destination: 'BOS', region: 'americas', tripNights: 6, offsetDays: 42 },
  { routeId: 'ork-yyz', origin: 'ORK', destination: 'YYZ', region: 'americas', tripNights: 8, offsetDays: 46 },
];

const CABIN_TO_SERPAPI: Record<CabinClass, string> = {
  economy: '1',
  premium: '2',
  business: '3',
  first: '4',
};

/** Hard cap of 8 SerpApi searches per daily run (~240/month, staying inside the 250 free monthly tier). */
const HARD_CALL_CAP = 8;
const REQUEST_PACING_MS = 350;
const SERPAPI_ENDPOINT = 'https://serpapi.com/search.json';

const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_LONG = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const DAYS_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

interface SerpApiFlightSegment {
  departure_airport?: { id?: string; name?: string; time?: string };
  arrival_airport?: { id?: string; name?: string; time?: string };
  duration?: number;
  airplane?: string;
  airline?: string;
  flight_number?: string;
}

interface SerpApiLayover {
  id?: string;
  name?: string;
  duration?: number;
}

interface SerpApiItinerary {
  price?: number;
  total_duration?: number;
  flights?: SerpApiFlightSegment[];
  layovers?: SerpApiLayover[];
}

interface SerpApiResponse {
  error?: string;
  best_flights?: SerpApiItinerary[];
  other_flights?: SerpApiItinerary[];
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function formatIso(d: Date): string {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function formatShortDisplay(d: Date): string {
  return `${String(d.getUTCDate()).padStart(2, '0')} ${MONTHS_SHORT[d.getUTCMonth()]}`;
}

function formatMinutes(totalMins?: number): string | undefined {
  if (typeof totalMins !== 'number' || !Number.isFinite(totalMins) || totalMins <= 0) {
    return undefined;
  }
  const h = Math.floor(totalMins / 60);
  const m = Math.round(totalMins % 60);
  return h > 0 ? `${h}h ${String(m).padStart(2, '0')}m` : `${m}m`;
}

function extractTime(serpTime?: string): string | undefined {
  if (!serpTime) return undefined;
  // SerpApi format is typically "YYYY-MM-DD HH:MM"
  const match = serpTime.match(/(\d{2}:\d{2})/);
  return match ? match[1] : undefined;
}

function isNextDay(departTime?: string, arriveTime?: string): boolean {
  if (!departTime || !arriveTime) return false;
  return arriveTime.slice(0, 10) > departTime.slice(0, 10);
}

function parseRequestedCabins(): CabinClass[] {
  const valid: CabinClass[] = ['economy', 'premium', 'business', 'first'];
  const raw = (process.env.SERPAPI_CABINS || 'economy').trim().toLowerCase();
  if (raw === 'all') return valid;
  const parsed = raw
    .split(',')
    .map((s) => s.trim())
    .filter((s): s is CabinClass => (valid as string[]).includes(s));
  return parsed.length > 0 ? parsed : ['economy'];
}

function loadExistingOverrides(filePath: string): Map<string, LiveFareOverride> {
  const map = new Map<string, LiveFareOverride>();
  if (!fs.existsSync(filePath)) return map;

  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw) as Partial<LiveFeedPayload>;
    if (!Array.isArray(parsed.overrides)) return map;

    for (const item of parsed.overrides) {
      if (
        item &&
        typeof item.routeId === 'string' &&
        typeof item.cabin === 'string' &&
        typeof item.fareEur === 'number' &&
        Number.isFinite(item.fareEur) &&
        item.fareEur > 0 &&
        typeof item.outboundIso === 'string' &&
        typeof item.returnIso === 'string'
      ) {
        const lastUpdated =
          typeof item.lastUpdated === 'string' && item.lastUpdated.length > 0
            ? item.lastUpdated
            : typeof parsed.fetchedAt === 'string'
              ? parsed.fetchedAt
              : '1970-01-01T00:00:00.000Z';
        map.set(`${item.routeId}:${item.cabin}`, {
          ...item,
          lastUpdated,
        });
      }
    }
  } catch (err) {
    console.warn(
      'Could not parse existing daily-deals.json; starting fresh:',
      err instanceof Error ? err.message : 'unknown error'
    );
  }

  return map;
}

async function fetchSerpApiFlight(
  apiKey: string,
  target: RouteQueryTarget,
  cabin: CabinClass,
  outIso: string,
  retIso: string
): Promise<SerpApiItinerary | null> {
  const params = new URLSearchParams({
    engine: 'google_flights',
    departure_id: target.origin,
    arrival_id: target.destination,
    outbound_date: outIso,
    return_date: retIso,
    currency: 'EUR',
    gl: 'ie',
    hl: 'en',
    type: '1',
    travel_class: CABIN_TO_SERPAPI[cabin],
    api_key: apiKey,
  });

  const res = await fetch(`${SERPAPI_ENDPOINT}?${params.toString()}`);
  if (!res.ok) {
    // Never log the full URL (which includes api_key)
    throw new Error(`HTTP ${res.status} for ${target.origin}->${target.destination} (${cabin})`);
  }

  const data = (await res.json()) as SerpApiResponse;
  if (data.error) {
    throw new Error(`SerpApi error for ${target.origin}->${target.destination}: ${data.error}`);
  }

  const combined: SerpApiItinerary[] = [
    ...(Array.isArray(data.best_flights) ? data.best_flights : []),
    ...(Array.isArray(data.other_flights) ? data.other_flights : []),
  ].filter(
    (item) =>
      typeof item.price === 'number' &&
      Number.isFinite(item.price) &&
      item.price > 0 &&
      Array.isArray(item.flights) &&
      item.flights.length > 0
  );

  if (combined.length === 0) return null;

  // Prefer direct or 1-stop itineraries with the lowest EUR price
  const singleStopOrDirect = combined.filter((item) => (item.flights?.length ?? 99) <= 2);
  const pool = singleStopOrDirect.length > 0 ? singleStopOrDirect : combined;

  pool.sort((a, b) => (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER));
  return pool[0] ?? null;
}

async function main() {
  const apiKey = process.env.SERPAPI_API_KEY?.trim();
  if (!apiKey) {
    console.error(
      'Missing SERPAPI_API_KEY environment variable. Add it to .env or GitHub Actions Secrets (see DAILY_SYNC_SETUP.md).'
    );
    process.exit(1);
  }

  const outPath = path.resolve(process.cwd(), 'public', 'data', 'daily-deals.json');
  const existingMap = loadExistingOverrides(outPath);

  const now = new Date();
  const minValidOutIso = formatIso(
    new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 3))
  );
  const cabins = parseRequestedCabins();

  // Build candidate pool and pick the 8 routes with missing fares, expired dates, or oldest lastUpdated
  interface Candidate {
    target: RouteQueryTarget;
    cabin: CabinClass;
    key: string;
    priorityTs: number;
  }

  const candidates: Candidate[] = [];
  for (const cabin of cabins) {
    for (const target of ROUTE_TARGETS) {
      const key = `${target.routeId}:${cabin}`;
      const existing = existingMap.get(key);

      let priorityTs: number;
      if (!existing) {
        priorityTs = 0; // Missing live fare — highest priority
      } else if (existing.outboundIso < minValidOutIso) {
        priorityTs = 1; // Saved departure date is too close or in the past — refresh next
      } else {
        const parsedTs = Date.parse(existing.lastUpdated);
        priorityTs = Number.isFinite(parsedTs) ? parsedTs : 2;
      }

      candidates.push({ target, cabin, key, priorityTs });
    }
  }

  candidates.sort((a, b) => a.priorityTs - b.priorityTs);
  const batch = candidates.slice(0, HARD_CALL_CAP);

  console.log(
    `Rotating ${batch.length} of ${candidates.length} route slots via SerpApi Google Flights (hard cap: ${HARD_CALL_CAP}/run).`
  );

  let callsMade = 0;
  let updatedCount = 0;

  for (const item of batch) {
    if (callsMade >= HARD_CALL_CAP) break;

    const outboundDateObj = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + item.target.offsetDays)
    );
    const returnDateObj = new Date(outboundDateObj);
    returnDateObj.setUTCDate(returnDateObj.getUTCDate() + item.target.tripNights);

    const outIso = formatIso(outboundDateObj);
    const retIso = formatIso(returnDateObj);

    callsMade += 1;
    try {
      const best = await fetchSerpApiFlight(apiKey, item.target, item.cabin, outIso, retIso);
      if (best && typeof best.price === 'number' && best.flights && best.flights.length > 0) {
        const segs = best.flights;
        const firstSeg = segs[0];
        const lastSeg = segs[segs.length - 1];
        const stops: 0 | 1 = segs.length > 1 ? 1 : 0;
        const layoverObj = best.layovers?.[0];
        const stopAirport = stops === 1 ? (layoverObj?.id ?? firstSeg.arrival_airport?.id) : undefined;
        const layoverDuration = formatMinutes(layoverObj?.duration);
        const layoverText = stopAirport
          ? layoverDuration
            ? `${layoverDuration} in ${stopAirport}`
            : `1 stop in ${stopAirport}`
          : undefined;

        const flightNumbers = segs
          .map((s) => s.flight_number?.trim())
          .filter(Boolean)
          .join(' / ');

        const aircraftList = Array.from(
          new Set(segs.map((s) => s.airplane?.trim()).filter(Boolean))
        ).join(' / ');

        const durationStr = formatMinutes(best.total_duration);
        const updatedAt = new Date().toISOString();

        existingMap.set(item.key, {
          routeId: item.target.routeId,
          cabin: item.cabin,
          fareEur: Math.round(best.price),
          airline: firstSeg.airline?.trim() || undefined,
          stops,
          stopAirport,
          outboundIso: outIso,
          returnIso: retIso,
          outboundDate: formatShortDisplay(outboundDateObj),
          returnDate: formatShortDisplay(returnDateObj),
          totalDuration: durationStr,
          lastUpdated: updatedAt,
          outbound: {
            departTime: extractTime(firstSeg.departure_airport?.time),
            arriveTime: extractTime(lastSeg.arrival_airport?.time),
            nextDayArrival: isNextDay(
              firstSeg.departure_airport?.time,
              lastSeg.arrival_airport?.time
            ),
            flightNumber: flightNumbers || undefined,
            aircraft: aircraftList || undefined,
            duration: durationStr,
            layover: layoverText,
          },
        });

        updatedCount += 1;
        console.log(
          `  [${callsMade}/${HARD_CALL_CAP}] ${item.target.origin}->${item.target.destination} (${item.cabin}): €${Math.round(best.price)} on ${outIso}–${retIso}`
        );
      } else {
        console.warn(
          `  [${callsMade}/${HARD_CALL_CAP}] No priced itinerary returned for ${item.target.origin}->${item.target.destination} (${item.cabin}); keeping previous snapshot if any.`
        );
      }
    } catch (err) {
      console.warn(
        `  [${callsMade}/${HARD_CALL_CAP}] Skipped ${item.target.routeId} (${item.cabin}):`,
        err instanceof Error ? err.message : 'request failed'
      );
    }

    if (callsMade < batch.length) {
      await sleep(REQUEST_PACING_MS);
    }
  }

  const mergedOverrides = Array.from(existingMap.values()).sort((a, b) =>
    `${a.routeId}:${a.cabin}`.localeCompare(`${b.routeId}:${b.cabin}`)
  );

  const editionDate = formatIso(now);
  const payload: LiveFeedPayload = {
    source: mergedOverrides.length > 0 ? 'live' : 'reference',
    fetchedAt: now.toISOString(),
    editionDate,
    editionLabel: `Today · ${formatShortDisplay(now)}`,
    fullDate: `${DAYS_LONG[now.getUTCDay()]}, ${now.getUTCDate()} ${MONTHS_LONG[now.getUTCMonth()]} ${now.getUTCFullYear()}`,
    overrides: mergedOverrides,
  };

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');

  console.log(
    `Done: refreshed ${updatedCount} routes (${callsMade} API calls); ${mergedOverrides.length} total live routes stored in public/data/daily-deals.json.`
  );
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
