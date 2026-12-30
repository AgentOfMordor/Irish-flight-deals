export type AirportCode = 'DUB' | 'ORK' | 'SNN';
export type AirportFilter = 'ALL' | AirportCode;

export type RegionId = 'europe' | 'apac' | 'americas';

export type CabinClass = 'economy' | 'premium' | 'business' | 'first';

export type SortMode = 'value' | 'cheapest';

export type EditionId = '2026-12-30' | '2026-12-29' | '2026-12-28';

export interface DailyEdition {
  id: EditionId;
  label: string;
  fullDate: string;
  publishedTime: string;
  summaryNote: string;
}

export interface CabinOffer {
  fareEur: number;
  typicalFareEur: number;
  low90dEur: number;
  peak90dEur: number;
  productName: string;
  baggage: string;
  seatPitch: string;
  loungeAccess: boolean;
  flexibility: string;
}

export interface FlightLeg {
  departTime: string;
  arriveTime: string;
  nextDayArrival?: boolean;
  flightNumber: string;
  aircraft: string;
  duration: string;
  layover?: string;
}

export interface FlightRouteSeed {
  id: string;
  origin: AirportCode;
  destinationCode: string;
  destinationCity: string;
  destinationCountry: string;
  region: RegionId;
  airline: string;
  partnerAirline?: string;
  stops: 0 | 1;
  stopAirport?: string;
  totalDuration: string;
  distanceKm: number;
  usPreclearance?: boolean;
  outboundDate: string;
  returnDate: string;
  tripNights: number;
  outbound: FlightLeg;
  inbound: FlightLeg;
  editorialNote: string;
  cabins: Record<CabinClass, CabinOffer>;
  /** Edition-specific fare adjustments (multiplier or fixed EUR delta) so each daily edition feels authentic */
  editionDelta?: Partial<Record<EditionId, number>>;
}

export interface RevPointsInfo {
  available: boolean;
  program?: string;
  transferRatio?: string;
  pointsRequired?: number;
  taxesEur?: number;
  centsPerPoint?: number;
}

export interface ResolvedFlightDeal {
  uid: string;
  routeId: string;
  editionId: EditionId;
  origin: AirportCode;
  originCity: string;
  destinationCode: string;
  destinationCity: string;
  destinationCountry: string;
  region: RegionId;
  cabin: CabinClass;
  airline: string;
  partnerAirline?: string;
  stops: 0 | 1;
  stopAirport?: string;
  totalDuration: string;
  distanceKm: number;
  usPreclearance: boolean;
  outboundDate: string;
  returnDate: string;
  outboundIso?: string;
  returnIso?: string;
  lastUpdated?: string;
  isLiveFare: boolean;
  tripNights: number;
  outbound: FlightLeg;
  inbound: FlightLeg;
  editorialNote: string;
  fareEur: number;
  typicalFareEur: number;
  low90dEur: number;
  peak90dEur: number;
  savingsEur: number;
  savingsPct: number;
  centsPerKm: number;
  valueIndex: number;
  productName: string;
  baggage: string;
  seatPitch: string;
  loungeAccess: boolean;
  flexibility: string;
  revPoints: RevPointsInfo;
  allCabins: Record<CabinClass, CabinOffer>;
}

export interface LiveFareOverride {
  routeId: string;
  cabin: CabinClass;
  fareEur: number;
  airline?: string;
  stops?: 0 | 1;
  stopAirport?: string;
  outboundIso: string;
  returnIso: string;
  outboundDate: string;
  returnDate: string;
  totalDuration?: string;
  lastUpdated: string;
  outbound?: Partial<FlightLeg>;
  inbound?: Partial<FlightLeg>;
}

export interface LiveFeedPayload {
  source: 'live' | 'reference';
  fetchedAt: string;
  editionDate: string;
  editionLabel: string;
  fullDate: string;
  overrides: LiveFareOverride[];
}

export interface RegionMeta {
  id: RegionId;
  indexLabel: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  imageAlt: string;
  imageCaption: string;
}

export interface CabinMeta {
  id: CabinClass;
  label: string;
  shortLabel: string;
  tagline: string;
  typicalPerks: string;
}
