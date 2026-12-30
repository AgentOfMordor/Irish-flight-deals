import { CabinClass, LiveFareOverride, LiveFeedPayload } from '../types/flight';

const VALID_CABINS = new Set<string>(['economy', 'premium', 'business', 'first']);
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function parseValidOverride(item: unknown, fallbackTimestamp: string): LiveFareOverride | null {
  if (!item || typeof item !== 'object') return null;
  const o = item as Record<string, unknown>;
  if (
    typeof o.routeId !== 'string' ||
    o.routeId.length === 0 ||
    typeof o.cabin !== 'string' ||
    !VALID_CABINS.has(o.cabin) ||
    typeof o.fareEur !== 'number' ||
    !Number.isFinite(o.fareEur) ||
    o.fareEur <= 0 ||
    typeof o.outboundIso !== 'string' ||
    !ISO_DATE_RE.test(o.outboundIso) ||
    typeof o.returnIso !== 'string' ||
    !ISO_DATE_RE.test(o.returnIso) ||
    typeof o.outboundDate !== 'string' ||
    typeof o.returnDate !== 'string'
  ) {
    return null;
  }

  return {
    ...(o as unknown as LiveFareOverride),
    cabin: o.cabin as CabinClass,
    lastUpdated:
      typeof o.lastUpdated === 'string' && o.lastUpdated.length > 0
        ? o.lastUpdated
        : fallbackTimestamp,
  };
}

export function validateLiveFeed(raw: unknown): LiveFeedPayload | null {
  if (!raw || typeof raw !== 'object') return null;
  const data = raw as Record<string, unknown>;

  if (data.source !== 'live' && data.source !== 'reference') return null;
  if (typeof data.fetchedAt !== 'string' || typeof data.editionDate !== 'string') return null;
  if (!Array.isArray(data.overrides)) return null;

  const overrides = data.overrides
    .map((item) => parseValidOverride(item, data.fetchedAt as string))
    .filter((item): item is LiveFareOverride => item !== null);

  return {
    source: data.source,
    fetchedAt: data.fetchedAt,
    editionDate: data.editionDate,
    editionLabel: typeof data.editionLabel === 'string' ? data.editionLabel : 'Today',
    fullDate: typeof data.fullDate === 'string' ? data.fullDate : data.editionDate,
    overrides,
  };
}

export async function loadDailyFeed(signal?: AbortSignal): Promise<LiveFeedPayload | null> {
  try {
    const res = await fetch('/data/daily-deals.json', {
      cache: 'no-cache',
      signal,
    });
    if (!res.ok) return null;
    const json: unknown = await res.json();
    return validateLiveFeed(json);
  } catch {
    return null;
  }
}
