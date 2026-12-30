import {
  AirportCode,
  AirportFilter,
  CabinClass,
  CabinMeta,
  DailyEdition,
  EditionId,
  FlightRouteSeed,
  LiveFeedPayload,
  RegionId,
  RegionMeta,
  ResolvedFlightDeal,
  RevPointsInfo,
  SortMode,
} from '../types/flight';

export const HERO_BANNER_IMAGE = '/src/assets/images/hero_irish_aviation_1798653003759.jpg';

export const AIRPORT_INFO: Record<AirportCode, { code: AirportCode; city: string; name: string; highlight: string }> = {
  DUB: {
    code: 'DUB',
    city: 'Dublin',
    name: 'Dublin Airport',
    highlight: 'Ireland’s primary hub · Direct US Preclearance & Gulf widebody links',
  },
  ORK: {
    code: 'ORK',
    city: 'Cork',
    name: 'Cork Airport',
    highlight: 'Munster gateway · Fast security & seamless KLM/Air France/LHR hubs',
  },
  SNN: {
    code: 'SNN',
    city: 'Shannon',
    name: 'Shannon Airport',
    highlight: 'West coast hub · Direct US Preclearance to NYC, Boston & Chicago',
  },
};

export const DAILY_EDITIONS: DailyEdition[] = [
  {
    id: '2026-12-30',
    label: 'Today · 30 Dec',
    fullDate: 'Wednesday, 30 December 2026',
    publishedTime: '06:30 IST',
    summaryNote: 'Winter seat sales live across Aer Lingus transatlantic routes and Q1 European city breaks.',
  },
  {
    id: '2026-12-29',
    label: '29 Dec',
    fullDate: 'Tuesday, 29 December 2026',
    publishedTime: '06:30 IST',
    summaryNote: 'Strong Gulf carrier drops to Tokyo and Singapore from Dublin, plus Cork–Amsterdam connectors.',
  },
  {
    id: '2026-12-28',
    label: '28 Dec',
    fullDate: 'Monday, 28 December 2026',
    publishedTime: '06:30 IST',
    summaryNote: 'Post-Christmas release across Iberian sun routes from Cork and Shannon.',
  },
];

export const REGIONS: RegionMeta[] = [
  {
    id: 'europe',
    indexLabel: '01',
    title: 'Europe',
    subtitle: 'Short-haul city breaks, Iberian winter sun, and direct hub links across the continent.',
    imageUrl: '/src/assets/images/region_europe_lisbon_1798653004752.jpg',
    imageAlt: 'Morning view of sunlit rooftops and river estuary in Lisbon, Portugal',
    imageCaption: 'Lisbon · Direct & 1-stop European leads',
  },
  {
    id: 'apac',
    indexLabel: '02',
    title: 'Asia-Pacific',
    subtitle: 'High-value one-stop widebody connections via Doha, Dubai, Istanbul, Amsterdam, and London.',
    imageUrl: '/src/assets/images/region_apac_tokyo_1798653005839.jpg',
    imageAlt: 'Twilight view of Tokyo skyline and Mount Fuji silhouette',
    imageCaption: 'Tokyo & APAC · Long-haul widebody leaders',
  },
  {
    id: 'americas',
    indexLabel: '03',
    title: 'The Americas',
    subtitle: 'Direct US Preclearance departures from Dublin and Shannon alongside Cork hub connections.',
    imageUrl: '/src/assets/images/region_americas_boston_1798653004973.jpg',
    imageAlt: 'Morning view of Boston waterfront skyline and brick harbour buildings',
    imageCaption: 'North America · Preclearance & transatlantic value',
  },
];

export const CABINS: CabinMeta[] = [
  {
    id: 'economy',
    label: 'Economy',
    shortLabel: 'Economy',
    tagline: 'Lowest return fares with carry-on or checked bag clarity',
    typicalPerks: '30–32″ pitch · Standard cabin bag · Meal on long-haul',
  },
  {
    id: 'premium',
    label: 'Premium Economy',
    shortLabel: 'Premium',
    tagline: 'Wider seats, extra legroom, priority boarding & AerSpace',
    typicalPerks: '36–38″ pitch or blocked middle · 2×23kg long-haul · Priority check-in',
  },
  {
    id: 'business',
    label: 'Business Class',
    shortLabel: 'Business',
    tagline: 'Lie-flat long-haul beds, lounge dining & Fast Track security',
    typicalPerks: 'Full flat bed (long-haul) · Executive lounge · 2×32kg checked',
  },
  {
    id: 'first',
    label: 'First & Flagship',
    shortLabel: 'First',
    tagline: 'Enclosed First suites on long-haul & flagship flexible European tiers',
    typicalPerks: 'Private suite / chauffeur transfers · Concorde / First lounges',
  },
];

const FLIGHT_ROUTES: FlightRouteSeed[] = [
  // ============================================================================
  // EUROPE — DUBLIN (DUB)
  // ============================================================================
  {
    id: 'dub-lis',
    origin: 'DUB',
    destinationCode: 'LIS',
    destinationCity: 'Lisbon',
    destinationCountry: 'Portugal',
    region: 'europe',
    airline: 'Aer Lingus',
    stops: 0,
    totalDuration: '2h 45m',
    distanceKm: 1640,
    outboundDate: '22 Jan',
    returnDate: '26 Jan',
    tripNights: 4,
    outbound: { departTime: '07:10', arriveTime: '09:55', flightNumber: 'EI 482', aircraft: 'Airbus A320neo', duration: '2h 45m' },
    inbound: { departTime: '20:40', arriveTime: '23:25', flightNumber: 'EI 487', aircraft: 'Airbus A320neo', duration: '2h 45m' },
    editorialNote: 'Morning departure and late evening return give four full days in Lisbon without taking extra leave.',
    editionDelta: { '2026-12-30': 0, '2026-12-29': 14, '2026-12-28': 9 },
    cabins: {
      economy: { fareEur: 68, typicalFareEur: 124, low90dEur: 64, peak90dEur: 215, productName: 'Smart Economy', baggage: '10kg cabin + under-seat', seatPitch: '31″', loungeAccess: false, flexibility: 'Changeable for fee' },
      premium: { fareEur: 169, typicalFareEur: 265, low90dEur: 162, peak90dEur: 360, productName: 'AerSpace', baggage: '10kg cabin + 20kg checked', seatPitch: 'Row 1 · Blocked middle', loungeAccess: true, flexibility: 'Free same-day switch' },
      business: { fareEur: 318, typicalFareEur: 495, low90dEur: 310, peak90dEur: 640, productName: 'TAP Executive (via codeshare)', baggage: '2×32kg checked', seatPitch: '33″ · Blocked middle', loungeAccess: true, flexibility: 'Refundable minus fee' },
      first: { fareEur: 585, typicalFareEur: 860, low90dEur: 560, peak90dEur: 1090, productName: 'Flagship Flex + Platinum Lounge', baggage: '2×32kg + Fast Track', seatPitch: 'Front Row · Full Flex', loungeAccess: true, flexibility: 'Fully refundable' },
    },
  },
  {
    id: 'dub-mxp',
    origin: 'DUB',
    destinationCode: 'MXP',
    destinationCity: 'Milan Malpensa',
    destinationCountry: 'Italy',
    region: 'europe',
    airline: 'Aer Lingus',
    stops: 0,
    totalDuration: '2h 35m',
    distanceKm: 1415,
    outboundDate: '29 Jan',
    returnDate: '01 Feb',
    tripNights: 3,
    outbound: { departTime: '07:25', arriveTime: '11:00', flightNumber: 'EI 432', aircraft: 'Airbus A320', duration: '2h 35m' },
    inbound: { departTime: '21:15', arriveTime: '22:55', flightNumber: 'EI 439', aircraft: 'Airbus A320', duration: '2h 40m' },
    editorialNote: 'Main Milan airport with direct Malpensa Express rail to Centrale in 50 minutes—cheaper than Bergamo once transfers are included.',
    editionDelta: { '2026-12-30': 6, '2026-12-29': -8, '2026-12-28': 4 },
    cabins: {
      economy: { fareEur: 74, typicalFareEur: 132, low90dEur: 69, peak90dEur: 230, productName: 'Saver + 10kg', baggage: '10kg cabin bag', seatPitch: '31″', loungeAccess: false, flexibility: 'Changeable for fee' },
      premium: { fareEur: 178, typicalFareEur: 274, low90dEur: 170, peak90dEur: 375, productName: 'AerSpace', baggage: '10kg cabin + 20kg checked', seatPitch: 'Row 1 · Blocked middle', loungeAccess: true, flexibility: 'Free date changes' },
      business: { fareEur: 342, typicalFareEur: 520, low90dEur: 325, peak90dEur: 680, productName: 'Swiss Business (1-stop ZRH)', baggage: '2×32kg checked', seatPitch: '32″ · Blocked middle', loungeAccess: true, flexibility: 'Flexible ticket' },
      first: { fareEur: 610, typicalFareEur: 890, low90dEur: 590, peak90dEur: 1120, productName: 'Flagship Flex + Chauffeur Transfer', baggage: '2×32kg + Fast Track', seatPitch: 'Row 1 · Full Flex', loungeAccess: true, flexibility: 'Fully refundable' },
    },
  },
  {
    id: 'dub-vie',
    origin: 'DUB',
    destinationCode: 'VIE',
    destinationCity: 'Vienna',
    destinationCountry: 'Austria',
    region: 'europe',
    airline: 'Ryanair',
    stops: 0,
    totalDuration: '2h 50m',
    distanceKm: 1685,
    outboundDate: '05 Feb',
    returnDate: '08 Feb',
    tripNights: 3,
    outbound: { departTime: '06:50', arriveTime: '10:40', flightNumber: 'FR 7364', aircraft: 'Boeing 737 MAX 8', duration: '2h 50m' },
    inbound: { departTime: '20:55', arriveTime: '22:50', flightNumber: 'FR 7365', aircraft: 'Boeing 737 MAX 8', duration: '2h 55m' },
    editorialNote: 'Priced with Regular fare (10kg cabin bag + reserved seat included) to keep comparisons apples-to-apples.',
    editionDelta: { '2026-12-30': 4, '2026-12-29': 10, '2026-12-28': -6 },
    cabins: {
      economy: { fareEur: 79, typicalFareEur: 138, low90dEur: 72, peak90dEur: 245, productName: 'Regular (Bag + Seat)', baggage: '10kg cabin + priority', seatPitch: '30″', loungeAccess: false, flexibility: 'Changeable for fee' },
      premium: { fareEur: 194, typicalFareEur: 290, low90dEur: 185, peak90dEur: 390, productName: 'Austrian Economy Flex+', baggage: '1×23kg + extra legroom', seatPitch: '34″', loungeAccess: false, flexibility: 'Free rebooking' },
      business: { fareEur: 329, typicalFareEur: 510, low90dEur: 315, peak90dEur: 690, productName: 'Lufthansa Business (via FRA)', baggage: '2×32kg checked', seatPitch: '32″ · Blocked middle', loungeAccess: true, flexibility: 'Flexible ticket' },
      first: { fareEur: 640, typicalFareEur: 940, low90dEur: 620, peak90dEur: 1180, productName: 'Lufthansa Flagship Flex', baggage: '2×32kg + First Lounge FRA', seatPitch: 'Front Row · Full Flex', loungeAccess: true, flexibility: 'Fully refundable' },
    },
  },

  // ============================================================================
  // EUROPE — CORK (ORK)
  // ============================================================================
  {
    id: 'ork-fao',
    origin: 'ORK',
    destinationCode: 'FAO',
    destinationCity: 'Faro',
    destinationCountry: 'Portugal',
    region: 'europe',
    airline: 'Aer Lingus',
    stops: 0,
    totalDuration: '2h 40m',
    distanceKm: 1620,
    outboundDate: '16 Jan',
    returnDate: '20 Jan',
    tripNights: 4,
    outbound: { departTime: '07:35', arriveTime: '10:15', flightNumber: 'EI 820', aircraft: 'Airbus A320', duration: '2h 40m' },
    inbound: { departTime: '11:00', arriveTime: '13:45', flightNumber: 'EI 821', aircraft: 'Airbus A320', duration: '2h 45m' },
    editorialNote: 'Standout winter sun value directly out of Cork with effortless 10-minute security queues.',
    editionDelta: { '2026-12-30': 0, '2026-12-29': 8, '2026-12-28': -10 },
    cabins: {
      economy: { fareEur: 62, typicalFareEur: 118, low90dEur: 58, peak90dEur: 210, productName: 'Smart Economy', baggage: '10kg cabin + under-seat', seatPitch: '31″', loungeAccess: false, flexibility: 'Changeable for fee' },
      premium: { fareEur: 164, typicalFareEur: 258, low90dEur: 158, peak90dEur: 345, productName: 'AerSpace', baggage: '10kg cabin + 20kg checked', seatPitch: 'Row 1 · Blocked middle', loungeAccess: true, flexibility: 'Free same-day switch' },
      business: { fareEur: 336, typicalFareEur: 515, low90dEur: 320, peak90dEur: 660, productName: 'KLM Europe Business (via AMS)', baggage: '2×32kg checked', seatPitch: '33″ · Blocked middle', loungeAccess: true, flexibility: 'Flexible ticket' },
      first: { fareEur: 598, typicalFareEur: 880, low90dEur: 580, peak90dEur: 1080, productName: 'AerSpace Flex + Cork Aspire Suite', baggage: '2×23kg + Fast Track', seatPitch: 'Row 1 · Full Flex', loungeAccess: true, flexibility: 'Fully refundable' },
    },
  },
  {
    id: 'ork-ams',
    origin: 'ORK',
    destinationCode: 'AMS',
    destinationCity: 'Amsterdam',
    destinationCountry: 'Netherlands',
    region: 'europe',
    airline: 'KLM',
    stops: 0,
    totalDuration: '1h 55m',
    distanceKm: 890,
    outboundDate: '23 Jan',
    returnDate: '26 Jan',
    tripNights: 3,
    outbound: { departTime: '06:00', arriveTime: '08:55', flightNumber: 'KL 1084', aircraft: 'Embraer E195-E2', duration: '1h 55m' },
    inbound: { departTime: '21:20', arriveTime: '22:15', flightNumber: 'KL 1089', aircraft: 'Embraer E195-E2', duration: '1h 55m' },
    editorialNote: 'Twice-daily Embraer E195-E2 service with no middle seats—ideal weekend schedule from Cork.',
    editionDelta: { '2026-12-30': 4, '2026-12-29': -12, '2026-12-28': 6 },
    cabins: {
      economy: { fareEur: 96, typicalFareEur: 158, low90dEur: 89, peak90dEur: 265, productName: 'KLM Standard', baggage: '12kg cabin + snack/drink', seatPitch: '31″ · 2–2 layout', loungeAccess: false, flexibility: 'Changeable for fee' },
      premium: { fareEur: 152, typicalFareEur: 245, low90dEur: 146, peak90dEur: 330, productName: 'Economy Comfort', baggage: '12kg cabin + 23kg checked', seatPitch: '35″ · Front cabin', loungeAccess: false, flexibility: 'Free date changes' },
      business: { fareEur: 289, typicalFareEur: 470, low90dEur: 279, peak90dEur: 620, productName: 'Europe Business Class', baggage: '2×32kg checked', seatPitch: '33″ · 1–1 privacy', loungeAccess: true, flexibility: 'Full SkyPriority + Lounge' },
      first: { fareEur: 540, typicalFareEur: 810, low90dEur: 525, peak90dEur: 990, productName: 'KLM Business Flex + VIP Schiphol', baggage: '2×32kg + VIP transfer', seatPitch: 'Row 1 · Full Flex', loungeAccess: true, flexibility: 'Fully refundable' },
    },
  },
  {
    id: 'ork-fco',
    origin: 'ORK',
    destinationCode: 'FCO',
    destinationCity: 'Rome Fiumicino',
    destinationCountry: 'Italy',
    region: 'europe',
    airline: 'Ryanair',
    stops: 0,
    totalDuration: '3h 00m',
    distanceKm: 1850,
    outboundDate: '06 Feb',
    returnDate: '10 Feb',
    tripNights: 4,
    outbound: { departTime: '08:15', arriveTime: '12:15', flightNumber: 'FR 5212', aircraft: 'Boeing 737-800', duration: '3h 00m' },
    inbound: { departTime: '12:45', arriveTime: '14:55', flightNumber: 'FR 5213', aircraft: 'Boeing 737-800', duration: '3h 10m' },
    editorialNote: 'Direct Cork-to-Rome route priced with priority 10kg cabin bag and reserved seat included.',
    editionDelta: { '2026-12-30': 2, '2026-12-29': 6, '2026-12-28': -4 },
    cabins: {
      economy: { fareEur: 84, typicalFareEur: 146, low90dEur: 76, peak90dEur: 255, productName: 'Regular (Bag + Seat)', baggage: '10kg cabin + priority', seatPitch: '30″', loungeAccess: false, flexibility: 'Changeable for fee' },
      premium: { fareEur: 189, typicalFareEur: 288, low90dEur: 180, peak90dEur: 395, productName: 'Air France Comfort (via CDG)', baggage: '12kg cabin + 23kg checked', seatPitch: '34″', loungeAccess: false, flexibility: 'Free date changes' },
      business: { fareEur: 348, typicalFareEur: 535, low90dEur: 335, peak90dEur: 690, productName: 'Air France Business (via CDG)', baggage: '2×32kg checked', seatPitch: '32″ · Blocked middle', loungeAccess: true, flexibility: 'Flexible ticket' },
      first: { fareEur: 625, typicalFareEur: 920, low90dEur: 605, peak90dEur: 1150, productName: 'Air France Business Flex + CDG VIP', baggage: '2×32kg + lounge dining', seatPitch: 'Row 1 · Full Flex', loungeAccess: true, flexibility: 'Fully refundable' },
    },
  },

  // ============================================================================
  // EUROPE — SHANNON (SNN)
  // ============================================================================
  {
    id: 'snn-opo',
    origin: 'SNN',
    destinationCode: 'OPO',
    destinationCity: 'Porto',
    destinationCountry: 'Portugal',
    region: 'europe',
    airline: 'Ryanair',
    stops: 0,
    totalDuration: '2h 25m',
    distanceKm: 1390,
    outboundDate: '24 Jan',
    returnDate: '28 Jan',
    tripNights: 4,
    outbound: { departTime: '08:05', arriveTime: '10:30', flightNumber: 'FR 3812', aircraft: 'Boeing 737 MAX 8', duration: '2h 25m' },
    inbound: { departTime: '11:00', arriveTime: '13:25', flightNumber: 'FR 3813', aircraft: 'Boeing 737 MAX 8', duration: '2h 25m' },
    editorialNote: 'Under €65 return with priority cabin bag included; fastest Atlantic coast hop from the west of Ireland.',
    editionDelta: { '2026-12-30': 0, '2026-12-29': 5, '2026-12-28': -5 },
    cabins: {
      economy: { fareEur: 64, typicalFareEur: 119, low90dEur: 59, peak90dEur: 205, productName: 'Regular (Bag + Seat)', baggage: '10kg cabin + priority', seatPitch: '30″', loungeAccess: false, flexibility: 'Changeable for fee' },
      premium: { fareEur: 174, typicalFareEur: 268, low90dEur: 165, peak90dEur: 355, productName: 'AerSpace + BA Connect', baggage: '10kg cabin + 23kg checked', seatPitch: 'Extra legroom', loungeAccess: true, flexibility: 'Flexible date switch' },
      business: { fareEur: 338, typicalFareEur: 518, low90dEur: 325, peak90dEur: 675, productName: 'Club Europe (via LHR)', baggage: '2×32kg checked', seatPitch: '31″ · Blocked middle', loungeAccess: true, flexibility: 'Flexible ticket' },
      first: { fareEur: 605, typicalFareEur: 895, low90dEur: 590, peak90dEur: 1110, productName: 'Club Flex + Galleries First LHR', baggage: '2×32kg + Fast Track', seatPitch: 'Row 1 · Full Flex', loungeAccess: true, flexibility: 'Fully refundable' },
    },
  },
  {
    id: 'snn-cdg',
    origin: 'SNN',
    destinationCode: 'CDG',
    destinationCity: 'Paris Charles de Gaulle',
    destinationCountry: 'France',
    region: 'europe',
    airline: 'Aer Lingus',
    stops: 0,
    totalDuration: '1h 50m',
    distanceKm: 880,
    outboundDate: '30 Jan',
    returnDate: '02 Feb',
    tripNights: 3,
    outbound: { departTime: '08:20', arriveTime: '11:10', flightNumber: 'EI 904', aircraft: 'Airbus A320neo', duration: '1h 50m' },
    inbound: { departTime: '19:45', arriveTime: '20:40', flightNumber: 'EI 905', aircraft: 'Airbus A320neo', duration: '1h 55m' },
    editorialNote: 'Direct Shannon-to-CDG service with convenient RER B access straight into central Paris.',
    editionDelta: { '2026-12-30': 3, '2026-12-29': -7, '2026-12-28': 2 },
    cabins: {
      economy: { fareEur: 82, typicalFareEur: 142, low90dEur: 74, peak90dEur: 240, productName: 'Smart Economy', baggage: '10kg cabin + under-seat', seatPitch: '31″', loungeAccess: false, flexibility: 'Changeable for fee' },
      premium: { fareEur: 162, typicalFareEur: 256, low90dEur: 155, peak90dEur: 340, productName: 'AerSpace', baggage: '10kg cabin + 20kg checked', seatPitch: 'Row 1 · Blocked middle', loungeAccess: true, flexibility: 'Free same-day switch' },
      business: { fareEur: 312, typicalFareEur: 488, low90dEur: 298, peak90dEur: 630, productName: 'Air France Business Codeshare', baggage: '2×32kg checked', seatPitch: '32″ · Blocked middle', loungeAccess: true, flexibility: 'Flexible ticket' },
      first: { fareEur: 575, typicalFareEur: 850, low90dEur: 560, peak90dEur: 1040, productName: 'AerSpace Flex + Ború Lounge', baggage: '2×23kg + Fast Track', seatPitch: 'Row 1 · Full Flex', loungeAccess: true, flexibility: 'Fully refundable' },
    },
  },
  {
    id: 'snn-krk',
    origin: 'SNN',
    destinationCode: 'KRK',
    destinationCity: 'Kraków',
    destinationCountry: 'Poland',
    region: 'europe',
    airline: 'Ryanair',
    stops: 0,
    totalDuration: '2h 55m',
    distanceKm: 1895,
    outboundDate: '12 Feb',
    returnDate: '16 Feb',
    tripNights: 4,
    outbound: { departTime: '09:10', arriveTime: '13:05', flightNumber: 'FR 1924', aircraft: 'Boeing 737-800', duration: '2h 55m' },
    inbound: { departTime: '13:35', arriveTime: '15:40', flightNumber: 'FR 1925', aircraft: 'Boeing 737-800', duration: '3h 05m' },
    editorialNote: 'Exceptional cents-per-kilometre value on a nearly 3-hour Central European route out of Shannon.',
    editionDelta: { '2026-12-30': 5, '2026-12-29': 2, '2026-12-28': -8 },
    cabins: {
      economy: { fareEur: 72, typicalFareEur: 129, low90dEur: 66, peak90dEur: 220, productName: 'Regular (Bag + Seat)', baggage: '10kg cabin + priority', seatPitch: '30″', loungeAccess: false, flexibility: 'Changeable for fee' },
      premium: { fareEur: 186, typicalFareEur: 280, low90dEur: 178, peak90dEur: 375, productName: 'BA Plus / Extra Legroom (via LHR)', baggage: '1×23kg checked', seatPitch: '33″', loungeAccess: false, flexibility: 'Free rebooking' },
      business: { fareEur: 344, typicalFareEur: 528, low90dEur: 332, peak90dEur: 685, productName: 'Club Europe (via LHR)', baggage: '2×32kg checked', seatPitch: '31″ · Blocked middle', loungeAccess: true, flexibility: 'Flexible ticket' },
      first: { fareEur: 632, typicalFareEur: 930, low90dEur: 615, peak90dEur: 1140, productName: 'Club Flex + Executive Transfer', baggage: '2×32kg + Fast Track', seatPitch: 'Row 1 · Full Flex', loungeAccess: true, flexibility: 'Fully refundable' },
    },
  },

  // ============================================================================
  // APAC — DUBLIN (DUB)
  // ============================================================================
  {
    id: 'dub-hnd',
    origin: 'DUB',
    destinationCode: 'HND',
    destinationCity: 'Tokyo Haneda',
    destinationCountry: 'Japan',
    region: 'apac',
    airline: 'Qatar Airways',
    stops: 1,
    stopAirport: 'DOH',
    totalDuration: '17h 50m',
    distanceKm: 9590,
    outboundDate: '18 Feb',
    returnDate: '01 Mar',
    tripNights: 10,
    outbound: { departTime: '08:25', arriveTime: '11:15', nextDayArrival: true, flightNumber: 'QR 018 / QR 812', aircraft: 'Boeing 787-9 / A350-1000', duration: '17h 50m', layover: '1h 55m in Doha (DOH)' },
    inbound: { departTime: '23:55', arriveTime: '13:10', nextDayArrival: true, flightNumber: 'QR 813 / QR 017', aircraft: 'Airbus A350-1000 / B787-9', duration: '22h 15m', layover: '2h 10m in Doha (DOH)' },
    editorialNote: 'Rare sub-€530 Haneda fare with tight sub-2-hour Doha connection and 25kg checked luggage included.',
    editionDelta: { '2026-12-30': 0, '2026-12-29': -28, '2026-12-28': 24 },
    cabins: {
      economy: { fareEur: 519, typicalFareEur: 865, low90dEur: 495, peak90dEur: 1290, productName: 'Economy Classic', baggage: '25kg checked + 7kg cabin', seatPitch: '32″', loungeAccess: false, flexibility: 'Changeable for €150' },
      premium: { fareEur: 965, typicalFareEur: 1590, low90dEur: 920, peak90dEur: 2150, productName: 'BA World Traveller Plus (via LHR)', baggage: '2×23kg checked', seatPitch: '38″ · Dedicated cabin', loungeAccess: false, flexibility: 'Changeable for fee' },
      business: { fareEur: 1890, typicalFareEur: 3320, low90dEur: 1840, peak90dEur: 4650, productName: 'Qsuite Lie-Flat', baggage: '40kg checked', seatPitch: '79″ Enclosed Suite', loungeAccess: true, flexibility: 'Al Mourjan Lounge included' },
      first: { fareEur: 3890, typicalFareEur: 6450, low90dEur: 3790, peak90dEur: 8200, productName: 'Qatar / JAL First Suite', baggage: '50kg checked', seatPitch: '82″ Private Suite', loungeAccess: true, flexibility: 'Al Safwa First Lounge' },
    },
  },
  {
    id: 'dub-sin',
    origin: 'DUB',
    destinationCode: 'SIN',
    destinationCity: 'Singapore',
    destinationCountry: 'Singapore',
    region: 'apac',
    airline: 'Turkish Airlines',
    stops: 1,
    stopAirport: 'IST',
    totalDuration: '16h 40m',
    distanceKm: 10940,
    outboundDate: '25 Feb',
    returnDate: '07 Mar',
    tripNights: 9,
    outbound: { departTime: '10:35', arriveTime: '11:15', nextDayArrival: true, flightNumber: 'TK 1976 / TK 054', aircraft: 'Airbus A321neo / B777-300ER', duration: '16h 40m', layover: '1h 45m in Istanbul (IST)' },
    inbound: { departTime: '23:35', arriveTime: '09:30', nextDayArrival: true, flightNumber: 'TK 055 / TK 1975', aircraft: 'Boeing 777-300ER / A321neo', duration: '17h 55m', layover: '2h 05m in Istanbul (IST)' },
    editorialNote: '30kg checked allowance and hot Do&Co catering on both legs make this one of Ireland’s sharpest Asia deals.',
    editionDelta: { '2026-12-30': 8, '2026-12-29': -14, '2026-12-28': 18 },
    cabins: {
      economy: { fareEur: 548, typicalFareEur: 895, low90dEur: 525, peak90dEur: 1340, productName: 'EcoFly + 30kg', baggage: '30kg checked + 8kg cabin', seatPitch: '31–32″', loungeAccess: false, flexibility: 'Changeable for fee' },
      premium: { fareEur: 995, typicalFareEur: 1640, low90dEur: 960, peak90dEur: 2240, productName: 'Singapore Airlines Premium (via LHR)', baggage: '35kg checked', seatPitch: '38″ · Book the Cook', loungeAccess: false, flexibility: 'Free date changes' },
      business: { fareEur: 1960, typicalFareEur: 3390, low90dEur: 1890, peak90dEur: 4720, productName: 'Turkish Business Lie-Flat', baggage: '40kg checked', seatPitch: '78″ Flat Bed', loungeAccess: true, flexibility: 'IST Flagship Lounge' },
      first: { fareEur: 4180, typicalFareEur: 6890, low90dEur: 4050, peak90dEur: 8800, productName: 'Singapore Suites (via LHR)', baggage: '50kg checked', seatPitch: 'A380 Private Suite', loungeAccess: true, flexibility: 'The Private Room SIN' },
    },
  },
  {
    id: 'dub-syd',
    origin: 'DUB',
    destinationCode: 'SYD',
    destinationCity: 'Sydney',
    destinationCountry: 'Australia',
    region: 'apac',
    airline: 'Etihad Airways',
    stops: 1,
    stopAirport: 'AUH',
    totalDuration: '22h 55m',
    distanceKm: 17215,
    outboundDate: '04 Mar',
    returnDate: '21 Mar',
    tripNights: 15,
    outbound: { departTime: '08:40', arriveTime: '18:35', nextDayArrival: true, flightNumber: 'EY 048 / EY 454', aircraft: 'Boeing 787-9 / A350-1000', duration: '22h 55m', layover: '2h 15m in Abu Dhabi (AUH)' },
    inbound: { departTime: '21:50', arriveTime: '12:25', nextDayArrival: true, flightNumber: 'EY 455 / EY 045', aircraft: 'Airbus A350-1000 / B787-9', duration: '25h 35m', layover: '2h 30m in Abu Dhabi (AUH)' },
    editorialNote: 'Under €900 return to Australia on a single-stop itinerary via Abu Dhabi’s new Terminal A.',
    editionDelta: { '2026-12-30': 0, '2026-12-29': 35, '2026-12-28': 19 },
    cabins: {
      economy: { fareEur: 889, typicalFareEur: 1410, low90dEur: 860, peak90dEur: 2150, productName: 'Economy Value', baggage: '30kg checked + 7kg cabin', seatPitch: '32″', loungeAccess: false, flexibility: 'Changeable for fee' },
      premium: { fareEur: 1590, typicalFareEur: 2540, low90dEur: 1540, peak90dEur: 3450, productName: 'Qantas Premium (via LHR)', baggage: '2×23kg checked', seatPitch: '38″ · A380 Upper Deck', loungeAccess: false, flexibility: 'Flexible rebooking' },
      business: { fareEur: 2890, typicalFareEur: 4920, low90dEur: 2790, peak90dEur: 6800, productName: 'Etihad Business Studio', baggage: '40kg checked', seatPitch: '79″ Sliding Door Suite', loungeAccess: true, flexibility: 'AUH Business Lounge' },
      first: { fareEur: 4690, typicalFareEur: 7780, low90dEur: 4590, peak90dEur: 10400, productName: 'Emirates First Class (via DXB)', baggage: '50kg checked', seatPitch: 'A380 Private Suite + Shower', loungeAccess: true, flexibility: 'Chauffeur-drive DUB & SYD' },
    },
  },

  // ============================================================================
  // APAC — CORK (ORK)
  // ============================================================================
  {
    id: 'ork-bkk',
    origin: 'ORK',
    destinationCode: 'BKK',
    destinationCity: 'Bangkok',
    destinationCountry: 'Thailand',
    region: 'apac',
    airline: 'KLM',
    stops: 1,
    stopAirport: 'AMS',
    totalDuration: '15h 15m',
    distanceKm: 10020,
    outboundDate: '19 Feb',
    returnDate: '03 Mar',
    tripNights: 11,
    outbound: { departTime: '12:55', arriveTime: '11:10', nextDayArrival: true, flightNumber: 'KL 1086 / KL 875', aircraft: 'Embraer E195-E2 / B777-300ER', duration: '15h 15m', layover: '1h 40m in Amsterdam (AMS)' },
    inbound: { departTime: '12:35', arriveTime: '22:15', flightNumber: 'KL 876 / KL 1089', aircraft: 'Boeing 777-300ER / E195-E2', duration: '16h 40m', layover: '2h 00m in Amsterdam (AMS)' },
    editorialNote: 'Single-ticket KLM routing straight from Cork—skip the Dublin motorway and connect cleanly through Schiphol.',
    editionDelta: { '2026-12-30': 0, '2026-12-29': 18, '2026-12-28': -12 },
    cabins: {
      economy: { fareEur: 534, typicalFareEur: 875, low90dEur: 515, peak90dEur: 1280, productName: 'KLM Standard', baggage: '23kg checked + 12kg cabin', seatPitch: '31″', loungeAccess: false, flexibility: 'Changeable for fee' },
      premium: { fareEur: 938, typicalFareEur: 1520, low90dEur: 899, peak90dEur: 2050, productName: 'KLM Premium Comfort', baggage: '2×23kg checked', seatPitch: '38″ · Separate cabin', loungeAccess: false, flexibility: 'Free date changes' },
      business: { fareEur: 1945, typicalFareEur: 3260, low90dEur: 1880, peak90dEur: 4480, productName: 'World Business Class', baggage: '2×32kg checked', seatPitch: '78″ Flat Bed + Door', loungeAccess: true, flexibility: 'Crown Lounge AMS' },
      first: { fareEur: 4290, typicalFareEur: 6950, low90dEur: 4180, peak90dEur: 8900, productName: 'Air France La Première (via CDG)', baggage: '3×32kg checked', seatPitch: 'Private Curtained Suite', loungeAccess: true, flexibility: 'CDG Private Lounge + Porsche' },
    },
  },
  {
    id: 'ork-nrt',
    origin: 'ORK',
    destinationCode: 'NRT',
    destinationCity: 'Tokyo Narita',
    destinationCountry: 'Japan',
    region: 'apac',
    airline: 'Air France',
    stops: 1,
    stopAirport: 'CDG',
    totalDuration: '17h 30m',
    distanceKm: 9810,
    outboundDate: '02 Mar',
    returnDate: '13 Mar',
    tripNights: 10,
    outbound: { departTime: '11:40', arriveTime: '14:10', nextDayArrival: true, flightNumber: 'AF 1095 / AF 274', aircraft: 'Airbus A220 / A350-900', duration: '17h 30m', layover: '1h 55m in Paris (CDG)' },
    inbound: { departTime: '13:35', arriveTime: '22:45', flightNumber: 'AF 275 / AF 1094', aircraft: 'Airbus A350-900 / A220', duration: '18h 10m', layover: '2h 15m in Paris (CDG)' },
    editorialNote: 'A350-900 long-haul leg out of Paris makes this the quietest one-stop Tokyo flight available from Cork.',
    editionDelta: { '2026-12-30': 10, '2026-12-29': -15, '2026-12-28': 8 },
    cabins: {
      economy: { fareEur: 589, typicalFareEur: 935, low90dEur: 560, peak90dEur: 1390, productName: 'Economy Standard', baggage: '23kg checked + 12kg cabin', seatPitch: '31″', loungeAccess: false, flexibility: 'Changeable for fee' },
      premium: { fareEur: 980, typicalFareEur: 1610, low90dEur: 945, peak90dEur: 2190, productName: 'Air France Premium', baggage: '2×23kg checked', seatPitch: '38″ · Recliner seat', loungeAccess: false, flexibility: 'Free rebooking' },
      business: { fareEur: 2040, typicalFareEur: 3420, low90dEur: 1960, peak90dEur: 4690, productName: 'Air France Business Suite', baggage: '2×32kg checked', seatPitch: '78″ Sliding Door', loungeAccess: true, flexibility: 'CDG Salon Business' },
      first: { fareEur: 4380, typicalFareEur: 7100, low90dEur: 4250, peak90dEur: 9100, productName: 'La Première (CDG–HND)', baggage: '3×32kg checked', seatPitch: 'Private Suite · 4 Seats', loungeAccess: true, flexibility: 'Alain Ducasse Lounge' },
    },
  },
  {
    id: 'ork-icn',
    origin: 'ORK',
    destinationCode: 'ICN',
    destinationCity: 'Seoul Incheon',
    destinationCountry: 'South Korea',
    region: 'apac',
    airline: 'KLM',
    stops: 1,
    stopAirport: 'AMS',
    totalDuration: '16h 05m',
    distanceKm: 9140,
    outboundDate: '10 Mar',
    returnDate: '20 Mar',
    tripNights: 9,
    outbound: { departTime: '12:55', arriveTime: '14:00', nextDayArrival: true, flightNumber: 'KL 1086 / KL 855', aircraft: 'Embraer E195-E2 / B787-10', duration: '16h 05m', layover: '1h 50m in Amsterdam (AMS)' },
    inbound: { departTime: '22:25', arriveTime: '11:20', nextDayArrival: true, flightNumber: 'KL 856 / KL 1085', aircraft: 'Boeing 787-10 / E195-E2', duration: '21h 55m', layover: '2h 25m in Amsterdam (AMS)' },
    editorialNote: 'Arrives right before Seoul cherry blossom prelude with through-checked luggage from Cork.',
    editionDelta: { '2026-12-30': 6, '2026-12-29': 12, '2026-12-28': -14 },
    cabins: {
      economy: { fareEur: 572, typicalFareEur: 915, low90dEur: 545, peak90dEur: 1320, productName: 'KLM Standard', baggage: '23kg checked + 12kg cabin', seatPitch: '31″', loungeAccess: false, flexibility: 'Changeable for fee' },
      premium: { fareEur: 958, typicalFareEur: 1560, low90dEur: 920, peak90dEur: 2100, productName: 'Premium Comfort', baggage: '2×23kg checked', seatPitch: '38″ · Separate cabin', loungeAccess: false, flexibility: 'Free date changes' },
      business: { fareEur: 2090, typicalFareEur: 3480, low90dEur: 1995, peak90dEur: 4700, productName: 'World Business Class', baggage: '2×32kg checked', seatPitch: '78″ Flat Bed', loungeAccess: true, flexibility: 'Crown Lounge AMS' },
      first: { fareEur: 4450, typicalFareEur: 7200, low90dEur: 4320, peak90dEur: 9250, productName: 'Korean Air Kosmo Suite (via AMS)', baggage: '3×32kg checked', seatPitch: '83″ Enclosed Suite', loungeAccess: true, flexibility: 'Full Flex + Chauffeur' },
    },
  },

  // ============================================================================
  // APAC — SHANNON (SNN)
  // ============================================================================
  {
    id: 'snn-sin',
    origin: 'SNN',
    destinationCode: 'SIN',
    destinationCity: 'Singapore',
    destinationCountry: 'Singapore',
    region: 'apac',
    airline: 'Aer Lingus',
    partnerAirline: 'Singapore Airlines',
    stops: 1,
    stopAirport: 'LHR',
    totalDuration: '16h 20m',
    distanceKm: 11120,
    outboundDate: '21 Feb',
    returnDate: '04 Mar',
    tripNights: 10,
    outbound: { departTime: '07:45', arriveTime: '08:05', nextDayArrival: true, flightNumber: 'EI 380 / SQ 305', aircraft: 'Airbus A320 / A350-900', duration: '16h 20m', layover: '1h 55m in London (LHR T2)' },
    inbound: { departTime: '23:30', arriveTime: '10:35', nextDayArrival: true, flightNumber: 'SQ 322 / EI 381', aircraft: 'Airbus A380 / A320', duration: '19h 05m', layover: '2h 10m in London (LHR T2)' },
    editorialNote: 'Same-terminal Heathrow T2 transfer between Aer Lingus and Singapore Airlines—zero terminal buses required.',
    editionDelta: { '2026-12-30': 0, '2026-12-29': -18, '2026-12-28': 12 },
    cabins: {
      economy: { fareEur: 559, typicalFareEur: 925, low90dEur: 539, peak90dEur: 1380, productName: 'SQ Economy Standard', baggage: '30kg checked + 7kg cabin', seatPitch: '32″', loungeAccess: false, flexibility: 'Changeable for fee' },
      premium: { fareEur: 945, typicalFareEur: 1580, low90dEur: 915, peak90dEur: 2180, productName: 'SQ Premium Economy', baggage: '35kg checked', seatPitch: '38″ · Book the Cook', loungeAccess: false, flexibility: 'Free date changes' },
      business: { fareEur: 2120, typicalFareEur: 3590, low90dEur: 2040, peak90dEur: 4950, productName: 'SQ Long-Haul Business', baggage: '40kg checked', seatPitch: '78″ Extra-Wide Bed', loungeAccess: true, flexibility: 'SilverKris Lounge LHR & SIN' },
      first: { fareEur: 4320, typicalFareEur: 7150, low90dEur: 4190, peak90dEur: 9400, productName: 'Singapore A380 Suites', baggage: '50kg checked', seatPitch: 'Private Cabin + Swivel Armchair', loungeAccess: true, flexibility: 'The Private Room SIN' },
    },
  },
  {
    id: 'snn-hnd',
    origin: 'SNN',
    destinationCode: 'HND',
    destinationCity: 'Tokyo Haneda',
    destinationCountry: 'Japan',
    region: 'apac',
    airline: 'Aer Lingus',
    partnerAirline: 'Japan Airlines',
    stops: 1,
    stopAirport: 'LHR',
    totalDuration: '17h 45m',
    distanceKm: 9740,
    outboundDate: '26 Feb',
    returnDate: '09 Mar',
    tripNights: 10,
    outbound: { departTime: '12:15', arriveTime: '15:00', nextDayArrival: true, flightNumber: 'EI 384 / JL 044', aircraft: 'Airbus A320 / A350-1000', duration: '17h 45m', layover: '2h 20m in London (LHR)' },
    inbound: { departTime: '09:45', arriveTime: '19:20', flightNumber: 'JL 043 / EI 387', aircraft: 'Airbus A350-1000 / A320', duration: '18h 35m', layover: '2h 05m in London (LHR)' },
    editorialNote: 'Features Japan Airlines’ flagship A350-1000 cabin with generous 2×23kg checked bags even in Economy.',
    editionDelta: { '2026-12-30': 14, '2026-12-29': 4, '2026-12-28': -16 },
    cabins: {
      economy: { fareEur: 612, typicalFareEur: 965, low90dEur: 585, peak90dEur: 1450, productName: 'JAL Economy (2×23kg)', baggage: '2×23kg checked + 10kg cabin', seatPitch: '33″ · Best in class', loungeAccess: false, flexibility: 'Changeable for fee' },
      premium: { fareEur: 1020, typicalFareEur: 1690, low90dEur: 980, peak90dEur: 2290, productName: 'JAL A350-1000 Premium', baggage: '2×23kg checked', seatPitch: '42″ · Motorized recline', loungeAccess: true, flexibility: 'Sakura Lounge included' },
      business: { fareEur: 2240, typicalFareEur: 3750, low90dEur: 2150, peak90dEur: 5100, productName: 'JAL A350-1000 Business Suite', baggage: '3×32kg checked', seatPitch: '78″ Door + Headrest Audio', loungeAccess: true, flexibility: 'First/Business Lounge' },
      first: { fareEur: 4580, typicalFareEur: 7600, low90dEur: 4450, peak90dEur: 9900, productName: 'JAL A350-1000 First Suite', baggage: '3×32kg checked', seatPitch: 'Double-Bed Private Suite', loungeAccess: true, flexibility: 'JAL First Lounge HND' },
    },
  },
  {
    id: 'snn-hkg',
    origin: 'SNN',
    destinationCode: 'HKG',
    destinationCity: 'Hong Kong',
    destinationCountry: 'Hong Kong SAR',
    region: 'apac',
    airline: 'Aer Lingus',
    partnerAirline: 'Cathay Pacific',
    stops: 1,
    stopAirport: 'LHR',
    totalDuration: '16h 55m',
    distanceKm: 9820,
    outboundDate: '05 Mar',
    returnDate: '15 Mar',
    tripNights: 9,
    outbound: { departTime: '12:15', arriveTime: '13:10', nextDayArrival: true, flightNumber: 'EI 384 / CX 250', aircraft: 'Airbus A320 / B777-300ER', duration: '16h 55m', layover: '2h 15m in London (LHR)' },
    inbound: { departTime: '23:15', arriveTime: '10:35', nextDayArrival: true, flightNumber: 'CX 251 / EI 381', aircraft: 'Boeing 777-300ER / A320', duration: '19h 20m', layover: '2h 15m in London (LHR)' },
    editorialNote: 'Single-ticket interline through Shannon with Cathay Pacific’s Aria Suite widebody service from London.',
    editionDelta: { '2026-12-30': 8, '2026-12-29': 16, '2026-12-28': -10 },
    cabins: {
      economy: { fareEur: 584, typicalFareEur: 920, low90dEur: 558, peak90dEur: 1360, productName: 'Economy Essential', baggage: '23kg checked + 7kg cabin', seatPitch: '32″', loungeAccess: false, flexibility: 'Changeable for fee' },
      premium: { fareEur: 975, typicalFareEur: 1595, low90dEur: 940, peak90dEur: 2150, productName: 'Cathay Premium Economy', baggage: '2×23kg checked', seatPitch: '40″ · Winged headrest', loungeAccess: false, flexibility: 'Free date changes' },
      business: { fareEur: 2180, typicalFareEur: 3620, low90dEur: 2090, peak90dEur: 4900, productName: 'Cathay Aria Business Suite', baggage: '2×32kg checked', seatPitch: '78″ Sliding Door', loungeAccess: true, flexibility: 'The Pier Lounge HKG' },
      first: { fareEur: 4490, typicalFareEur: 7400, low90dEur: 4380, peak90dEur: 9600, productName: 'Cathay First Class', baggage: '3×32kg checked', seatPitch: '81″ Extra-Wide Suite', loungeAccess: true, flexibility: 'The Wing First Cabanas' },
    },
  },

  // ============================================================================
  // THE AMERICAS — SHANNON (SNN)
  // ============================================================================
  {
    id: 'snn-bos',
    origin: 'SNN',
    destinationCode: 'BOS',
    destinationCity: 'Boston',
    destinationCountry: 'United States',
    region: 'americas',
    airline: 'Aer Lingus',
    stops: 0,
    totalDuration: '6h 35m',
    distanceKm: 4655,
    usPreclearance: true,
    outboundDate: '28 Jan',
    returnDate: '03 Feb',
    tripNights: 6,
    outbound: { departTime: '13:05', arriveTime: '14:40', flightNumber: 'EI 135', aircraft: 'Airbus A321XLR', duration: '6h 35m' },
    inbound: { departTime: '18:55', arriveTime: '06:00', nextDayArrival: true, flightNumber: 'EI 134', aircraft: 'Airbus A321XLR', duration: '6h 05m' },
    editorialNote: 'Clear US immigration in Shannon in under 15 minutes and land as a domestic arrival in Boston for under €300 return.',
    editionDelta: { '2026-12-30': 0, '2026-12-29': 38, '2026-12-28': 24 },
    cabins: {
      economy: { fareEur: 298, typicalFareEur: 515, low90dEur: 289, peak90dEur: 790, productName: 'Smart Economy (23kg)', baggage: '23kg checked + 10kg cabin', seatPitch: '31–32″', loungeAccess: false, flexibility: 'Changeable for fee' },
      premium: { fareEur: 595, typicalFareEur: 960, low90dEur: 575, peak90dEur: 1380, productName: 'Extra Legroom Flex + Lounge', baggage: '2×23kg checked', seatPitch: '36″ Exit / Bulkhead', loungeAccess: true, flexibility: 'Free date changes' },
      business: { fareEur: 1295, typicalFareEur: 2340, low90dEur: 1260, peak90dEur: 3350, productName: 'A321XLR Lie-Flat Throne', baggage: '3×23kg checked', seatPitch: '78″ Full Flat · Solo seat', loungeAccess: true, flexibility: 'Ború & US Preclearance Lounge' },
      first: { fareEur: 2590, typicalFareEur: 4320, low90dEur: 2490, peak90dEur: 5800, productName: 'BA First Suite (via LHR)', baggage: '3×32kg checked', seatPitch: '80″ Private Suite', loungeAccess: true, flexibility: 'Concorde Room LHR' },
    },
  },
  {
    id: 'snn-jfk',
    origin: 'SNN',
    destinationCode: 'JFK',
    destinationCity: 'New York JFK',
    destinationCountry: 'United States',
    region: 'americas',
    airline: 'Aer Lingus',
    stops: 0,
    totalDuration: '7h 05m',
    distanceKm: 4950,
    usPreclearance: true,
    outboundDate: '04 Feb',
    returnDate: '10 Feb',
    tripNights: 6,
    outbound: { departTime: '12:30', arriveTime: '14:35', flightNumber: 'EI 111', aircraft: 'Airbus A321XLR', duration: '7h 05m' },
    inbound: { departTime: '18:20', arriveTime: '06:05', nextDayArrival: true, flightNumber: 'EI 110', aircraft: 'Airbus A321XLR', duration: '6h 45m' },
    editorialNote: 'Direct New York service with Shannon US Preclearance and newly fitted A321XLR cabins.',
    editionDelta: { '2026-12-30': 10, '2026-12-29': -14, '2026-12-28': 6 },
    cabins: {
      economy: { fareEur: 329, typicalFareEur: 540, low90dEur: 315, peak90dEur: 840, productName: 'Smart Economy (23kg)', baggage: '23kg checked + 10kg cabin', seatPitch: '31–32″', loungeAccess: false, flexibility: 'Changeable for fee' },
      premium: { fareEur: 645, typicalFareEur: 1040, low90dEur: 620, peak90dEur: 1490, productName: 'Delta Premium Select (Seasonal/1-stop)', baggage: '2×23kg checked', seatPitch: '38″ · Leg rest', loungeAccess: false, flexibility: 'Free date changes' },
      business: { fareEur: 1365, typicalFareEur: 2420, low90dEur: 1320, peak90dEur: 3500, productName: 'A321XLR Lie-Flat Business', baggage: '3×23kg checked', seatPitch: '78″ Full Flat Bed', loungeAccess: true, flexibility: 'Lounge + Preclearance' },
      first: { fareEur: 2680, typicalFareEur: 4490, low90dEur: 2580, peak90dEur: 6100, productName: 'BA First Suite (via LHR)', baggage: '3×32kg checked', seatPitch: '80″ Private Suite', loungeAccess: true, flexibility: 'Chelsea Lounge JFK' },
    },
  },
  {
    id: 'snn-ord',
    origin: 'SNN',
    destinationCode: 'ORD',
    destinationCity: 'Chicago O’Hare',
    destinationCountry: 'United States',
    region: 'americas',
    airline: 'United Airlines',
    stops: 0,
    totalDuration: '8h 05m',
    distanceKm: 5720,
    usPreclearance: true,
    outboundDate: '19 Feb',
    returnDate: '26 Feb',
    tripNights: 7,
    outbound: { departTime: '11:55', arriveTime: '14:00', flightNumber: 'UA 27', aircraft: 'Boeing 757-200', duration: '8h 05m' },
    inbound: { departTime: '17:50', arriveTime: '07:15', nextDayArrival: true, flightNumber: 'UA 26', aircraft: 'Boeing 757-200', duration: '7h 25m' },
    editorialNote: 'Direct Midwest connection with Shannon Preclearance and full Polaris lie-flat seating up front.',
    editionDelta: { '2026-12-30': 8, '2026-12-29': 16, '2026-12-28': -18 },
    cabins: {
      economy: { fareEur: 378, typicalFareEur: 610, low90dEur: 358, peak90dEur: 920, productName: 'United Economy', baggage: '23kg checked + carry-on', seatPitch: '31″', loungeAccess: false, flexibility: 'No change fees' },
      premium: { fareEur: 688, typicalFareEur: 1120, low90dEur: 655, peak90dEur: 1580, productName: 'Economy Plus + Priority', baggage: '2×23kg checked', seatPitch: '35″ · Extra legroom', loungeAccess: false, flexibility: 'Free date changes' },
      business: { fareEur: 1580, typicalFareEur: 2690, low90dEur: 1510, peak90dEur: 3850, productName: 'United Polaris Business', baggage: '2×32kg checked', seatPitch: '78″ Flat Bed + Saks Bedding', loungeAccess: true, flexibility: 'Polaris Lounge ORD' },
      first: { fareEur: 2890, typicalFareEur: 4780, low90dEur: 2790, peak90dEur: 6400, productName: 'BA First Suite (via LHR)', baggage: '3×32kg checked', seatPitch: '80″ Private Suite', loungeAccess: true, flexibility: 'Concorde Room LHR' },
    },
  },

  // ============================================================================
  // THE AMERICAS — DUBLIN (DUB)
  // ============================================================================
  {
    id: 'dub-yyz',
    origin: 'DUB',
    destinationCode: 'YYZ',
    destinationCity: 'Toronto Pearson',
    destinationCountry: 'Canada',
    region: 'americas',
    airline: 'Air Canada',
    stops: 0,
    totalDuration: '7h 20m',
    distanceKm: 5265,
    usPreclearance: false,
    outboundDate: '03 Feb',
    returnDate: '11 Feb',
    tripNights: 8,
    outbound: { departTime: '11:45', arriveTime: '14:05', flightNumber: 'AC 801', aircraft: 'Boeing 787-9 Dreamliner', duration: '7h 20m' },
    inbound: { departTime: '20:45', arriveTime: '08:25', nextDayArrival: true, flightNumber: 'AC 800', aircraft: 'Boeing 787-9 Dreamliner', duration: '6h 40m' },
    editorialNote: 'Widebody Dreamliner direct to Toronto with one of the strongest Premium Economy cabins on the Atlantic.',
    editionDelta: { '2026-12-30': 0, '2026-12-29': 15, '2026-12-28': -12 },
    cabins: {
      economy: { fareEur: 334, typicalFareEur: 565, low90dEur: 318, peak90dEur: 890, productName: 'Economy Standard', baggage: '23kg checked + carry-on', seatPitch: '31″ · 787 Dreamliner', loungeAccess: false, flexibility: 'Changeable for fee' },
      premium: { fareEur: 589, typicalFareEur: 1020, low90dEur: 565, peak90dEur: 1490, productName: 'Air Canada Premium Economy', baggage: '2×23kg checked', seatPitch: '38″ · 2–3–2 Cabin', loungeAccess: false, flexibility: 'Priority check-in & boarding' },
      business: { fareEur: 1480, typicalFareEur: 2590, low90dEur: 1420, peak90dEur: 3790, productName: 'Signature Class Pod', baggage: '2×32kg checked', seatPitch: '80″ Executive Pod', loungeAccess: true, flexibility: 'Signature Suite Dining YYZ' },
      first: { fareEur: 2790, typicalFareEur: 4650, low90dEur: 2690, peak90dEur: 6250, productName: 'BA First Suite (via LHR)', baggage: '3×32kg checked', seatPitch: '80″ Private Suite', loungeAccess: true, flexibility: 'Concorde Room LHR' },
    },
  },
  {
    id: 'dub-jfk',
    origin: 'DUB',
    destinationCode: 'JFK',
    destinationCity: 'New York JFK',
    destinationCountry: 'United States',
    region: 'americas',
    airline: 'Delta Air Lines',
    stops: 0,
    totalDuration: '7h 25m',
    distanceKm: 5110,
    usPreclearance: true,
    outboundDate: '21 Jan',
    returnDate: '27 Jan',
    tripNights: 6,
    outbound: { departTime: '11:30', arriveTime: '13:55', flightNumber: 'DL 45', aircraft: 'Airbus A330-900neo', duration: '7h 25m' },
    inbound: { departTime: '19:35', arriveTime: '07:15', nextDayArrival: true, flightNumber: 'DL 44', aircraft: 'Airbus A330-900neo', duration: '6h 40m' },
    editorialNote: 'Dublin T2 US Preclearance paired with Delta’s quiet A330-900neo and Delta One sliding-door suites.',
    editionDelta: { '2026-12-30': 6, '2026-12-29': -22, '2026-12-28': 10 },
    cabins: {
      economy: { fareEur: 342, typicalFareEur: 558, low90dEur: 325, peak90dEur: 870, productName: 'Main Cabin (23kg)', baggage: '23kg checked + carry-on', seatPitch: '31–32″ · 2–4–2 layout', loungeAccess: false, flexibility: 'No change fees' },
      premium: { fareEur: 618, typicalFareEur: 1050, low90dEur: 595, peak90dEur: 1520, productName: 'Delta Premium Select', baggage: '2×23kg checked', seatPitch: '38″ · Footrest + Amenity Kit', loungeAccess: false, flexibility: 'SkyPriority included' },
      business: { fareEur: 1410, typicalFareEur: 2490, low90dEur: 1365, peak90dEur: 3650, productName: 'Delta One Suite', baggage: '2×32kg checked', seatPitch: '79″ Sliding Door Suite', loungeAccess: true, flexibility: 'Delta One Lounge JFK' },
      first: { fareEur: 2540, typicalFareEur: 4380, low90dEur: 2450, peak90dEur: 5980, productName: 'British Airways First (via LHR)', baggage: '3×32kg checked', seatPitch: '80″ Enclosed Suite', loungeAccess: true, flexibility: 'Concorde Room & Chelsea Lounge' },
    },
  },
  {
    id: 'dub-sfo',
    origin: 'DUB',
    destinationCode: 'SFO',
    destinationCity: 'San Francisco',
    destinationCountry: 'United States',
    region: 'americas',
    airline: 'Aer Lingus',
    stops: 0,
    totalDuration: '10h 55m',
    distanceKm: 8190,
    usPreclearance: true,
    outboundDate: '11 Feb',
    returnDate: '20 Feb',
    tripNights: 9,
    outbound: { departTime: '12:40', arriveTime: '15:35', flightNumber: 'EI 061', aircraft: 'Airbus A330-300', duration: '10h 55m' },
    inbound: { departTime: '17:35', arriveTime: '11:45', nextDayArrival: true, flightNumber: 'EI 060', aircraft: 'Airbus A330-300', duration: '10h 10m' },
    editorialNote: 'Non-stop California with US Preclearance in Dublin—exceptionally low €/km across both Economy and Business.',
    editionDelta: { '2026-12-30': 0, '2026-12-29': 18, '2026-12-28': -15 },
    cabins: {
      economy: { fareEur: 418, typicalFareEur: 695, low90dEur: 398, peak90dEur: 1090, productName: 'Smart Economy (23kg)', baggage: '23kg checked + 10kg cabin', seatPitch: '32″ · 2–4–2 layout', loungeAccess: false, flexibility: 'Changeable for fee' },
      premium: { fareEur: 729, typicalFareEur: 1245, low90dEur: 699, peak90dEur: 1790, productName: 'Virgin Atlantic Premium (via LHR)', baggage: '2×23kg checked', seatPitch: '38″ · Leather + Welcome Fizz', loungeAccess: false, flexibility: 'Free date changes' },
      business: { fareEur: 1640, typicalFareEur: 2890, low90dEur: 1580, peak90dEur: 4190, productName: 'Aer Lingus A330 Lie-Flat', baggage: '3×23kg checked', seatPitch: '79″ Throne Seat · Direct Aisle', loungeAccess: true, flexibility: '51st & Green Preclearance Lounge' },
      first: { fareEur: 3120, typicalFareEur: 5250, low90dEur: 2990, peak90dEur: 7100, productName: 'Lufthansa First Class (via FRA)', baggage: '3×32kg checked', seatPitch: '82″ Bed + Separate Seat', loungeAccess: true, flexibility: 'First Class Terminal FRA' },
    },
  },

  // ============================================================================
  // THE AMERICAS — CORK (ORK)
  // ============================================================================
  {
    id: 'ork-jfk',
    origin: 'ORK',
    destinationCode: 'JFK',
    destinationCity: 'New York JFK',
    destinationCountry: 'United States',
    region: 'americas',
    airline: 'KLM',
    partnerAirline: 'Delta Air Lines',
    stops: 1,
    stopAirport: 'AMS',
    totalDuration: '11h 10m',
    distanceKm: 5240,
    usPreclearance: false,
    outboundDate: '29 Jan',
    returnDate: '04 Feb',
    tripNights: 6,
    outbound: { departTime: '06:00', arriveTime: '12:10', flightNumber: 'KL 1084 / DL 47', aircraft: 'Embraer E195-E2 / A330-900neo', duration: '11h 10m', layover: '1h 25m in Amsterdam (AMS)' },
    inbound: { departTime: '19:45', arriveTime: '11:40', nextDayArrival: true, flightNumber: 'DL 46 / KL 1085', aircraft: 'Airbus A330-900neo / E195-E2', duration: '10h 55m', layover: '1h 45m in Amsterdam (AMS)' },
    editorialNote: 'Sharpest transatlantic fare out of Cork—early morning departure lands you in Manhattan right after lunch.',
    editionDelta: { '2026-12-30': 0, '2026-12-29': 14, '2026-12-28': -10 },
    cabins: {
      economy: { fareEur: 368, typicalFareEur: 615, low90dEur: 349, peak90dEur: 940, productName: 'Standard Economy', baggage: '23kg checked + 12kg cabin', seatPitch: '31″', loungeAccess: false, flexibility: 'Changeable for fee' },
      premium: { fareEur: 662, typicalFareEur: 1110, low90dEur: 635, peak90dEur: 1590, productName: 'KLM Premium Comfort', baggage: '2×23kg checked', seatPitch: '38″ · Separate cabin', loungeAccess: false, flexibility: 'SkyPriority included' },
      business: { fareEur: 1545, typicalFareEur: 2680, low90dEur: 1480, peak90dEur: 3820, productName: 'Delta One / KLM World Business', baggage: '2×32kg checked', seatPitch: '79″ Full Flat Bed', loungeAccess: true, flexibility: 'Crown Lounge AMS & JFK' },
      first: { fareEur: 2740, typicalFareEur: 4590, low90dEur: 2640, peak90dEur: 6150, productName: 'BA First Suite (via LHR)', baggage: '3×32kg checked', seatPitch: '80″ Private Suite', loungeAccess: true, flexibility: 'Concorde Room LHR' },
    },
  },
  {
    id: 'ork-bos',
    origin: 'ORK',
    destinationCode: 'BOS',
    destinationCity: 'Boston',
    destinationCountry: 'United States',
    region: 'americas',
    airline: 'Aer Lingus',
    partnerAirline: 'British Airways',
    stops: 1,
    stopAirport: 'LHR',
    totalDuration: '10h 35m',
    distanceKm: 4920,
    usPreclearance: false,
    outboundDate: '06 Feb',
    returnDate: '12 Feb',
    tripNights: 6,
    outbound: { departTime: '07:20', arriveTime: '12:55', flightNumber: 'EI 710 / BA 213', aircraft: 'Airbus A320 / B777-200', duration: '10h 35m', layover: '1h 55m in London (LHR)' },
    inbound: { departTime: '19:15', arriveTime: '10:55', nextDayArrival: true, flightNumber: 'BA 212 / EI 711', aircraft: 'Boeing 777-200 / A320', duration: '10h 40m', layover: '2h 05m in London (LHR)' },
    editorialNote: 'Reliable one-stop Cork-to-Boston option with British Airways’ Club Suite on the Atlantic leg.',
    editionDelta: { '2026-12-30': 6, '2026-12-29': -12, '2026-12-28': 8 },
    cabins: {
      economy: { fareEur: 382, typicalFareEur: 625, low90dEur: 365, peak90dEur: 950, productName: 'World Traveller Standard', baggage: '23kg checked + cabin', seatPitch: '31″', loungeAccess: false, flexibility: 'Changeable for fee' },
      premium: { fareEur: 678, typicalFareEur: 1135, low90dEur: 650, peak90dEur: 1620, productName: 'World Traveller Plus', baggage: '2×23kg checked', seatPitch: '38″ · Separate cabin', loungeAccess: false, flexibility: 'Priority boarding' },
      business: { fareEur: 1590, typicalFareEur: 2740, low90dEur: 1520, peak90dEur: 3920, productName: 'BA Club Suite', baggage: '2×32kg checked', seatPitch: '79″ Sliding Door Suite', loungeAccess: true, flexibility: 'Galleries Club LHR' },
      first: { fareEur: 2690, typicalFareEur: 4520, low90dEur: 2590, peak90dEur: 6050, productName: 'BA First Suite', baggage: '3×32kg checked', seatPitch: '80″ Private Suite', loungeAccess: true, flexibility: 'Concorde Room LHR' },
    },
  },
  {
    id: 'ork-yyz',
    origin: 'ORK',
    destinationCode: 'YYZ',
    destinationCity: 'Toronto Pearson',
    destinationCountry: 'Canada',
    region: 'americas',
    airline: 'Air France',
    stops: 1,
    stopAirport: 'CDG',
    totalDuration: '11h 45m',
    distanceKm: 5520,
    usPreclearance: false,
    outboundDate: '14 Feb',
    returnDate: '22 Feb',
    tripNights: 8,
    outbound: { departTime: '11:40', arriveTime: '18:25', flightNumber: 'AF 1095 / AF 356', aircraft: 'Airbus A220 / A350-900', duration: '11h 45m', layover: '1h 45m in Paris (CDG)' },
    inbound: { departTime: '19:15', arriveTime: '11:05', nextDayArrival: true, flightNumber: 'AF 351 / AF 1094', aircraft: 'Airbus A350-900 / A220', duration: '10h 50m', layover: '1h 55m in Paris (CDG)' },
    editorialNote: 'All-Airbus A220 and A350 itinerary from Cork via Paris with smooth bag check all the way to Toronto.',
    editionDelta: { '2026-12-30': 4, '2026-12-29': 10, '2026-12-28': -14 },
    cabins: {
      economy: { fareEur: 394, typicalFareEur: 640, low90dEur: 375, peak90dEur: 970, productName: 'Economy Standard', baggage: '23kg checked + 12kg cabin', seatPitch: '31″', loungeAccess: false, flexibility: 'Changeable for fee' },
      premium: { fareEur: 694, typicalFareEur: 1160, low90dEur: 668, peak90dEur: 1660, productName: 'Air France Premium', baggage: '2×23kg checked', seatPitch: '38″ · A350 Cabin', loungeAccess: false, flexibility: 'SkyPriority included' },
      business: { fareEur: 1630, typicalFareEur: 2810, low90dEur: 1560, peak90dEur: 3980, productName: 'Air France Business Suite', baggage: '2×32kg checked', seatPitch: '78″ Sliding Door', loungeAccess: true, flexibility: 'CDG Salon Business' },
      first: { fareEur: 2980, typicalFareEur: 4920, low90dEur: 2890, peak90dEur: 6550, productName: 'Swiss First (via ZRH)', baggage: '3×32kg checked', seatPitch: '80″ Private Suite', loungeAccess: true, flexibility: 'Swiss First Lounge ZRH' },
    },
  },
];

function applyEditionDelta(baseFare: number, cabin: CabinClass, delta: number): number {
  const cabinScale = cabin === 'economy' ? 1 : cabin === 'premium' ? 1.6 : cabin === 'business' ? 3.2 : 5.0;
  return Math.max(45, Math.round(baseFare + delta * cabinScale));
}

function computeValueIndex(params: {
  savingsPct: number;
  stops: 0 | 1;
  usPreclearance: boolean;
  loungeAccess: boolean;
  centsPerKm: number;
}): number {
  // Transparent value ranking combining discount vs 90-day avg, directness, preclearance, and distance efficiency
  const directBonus = params.stops === 0 ? 6.5 : 0;
  const preclearanceBonus = params.usPreclearance ? 3.5 : 0;
  const loungeBonus = params.loungeAccess ? 1.5 : 0;
  const efficiencyBonus = Math.max(0, 6 - params.centsPerKm * 45);
  return Number((params.savingsPct + directBonus + preclearanceBonus + loungeBonus + efficiencyBonus).toFixed(2));
}

const REVPOINTS_PARTNER_MAP: Record<string, string> = {
  'Aer Lingus': 'AerClub Avios',
  KLM: 'Flying Blue',
  'Air France': 'Flying Blue',
  'Qatar Airways': 'Qatar Privilege Club Avios',
  'Turkish Airlines': 'Miles&Smiles',
  'Etihad Airways': 'Etihad Guest',
};

function computeRevPointsInfo(
  route: FlightRouteSeed,
  cabin: CabinClass,
  fareEur: number
): RevPointsInfo {
  // Singapore Airlines KrisFlyer is not a Revolut RevPoints partner in Ireland
  if (route.partnerAirline === 'Singapore Airlines') {
    return { available: false };
  }

  const program = REVPOINTS_PARTNER_MAP[route.airline];
  if (!program) {
    return { available: false };
  }

  // Realistic off-peak return points & taxes by region and cabin class
  let pointsRequired: number;
  let taxesEur: number;

  if (route.region === 'europe') {
    const table: Record<CabinClass, [number, number]> = {
      economy: [15000, 38],
      premium: [25000, 48],
      business: [34000, 68],
      first: [48000, 82],
    };
    [pointsRequired, taxesEur] = table[cabin];
  } else if (route.region === 'americas') {
    const isWestCoast = route.distanceKm > 7000;
    const table: Record<CabinClass, [number, number]> = isWestCoast
      ? {
          economy: [32500, 198],
          premium: [62000, 235],
          business: [125000, 285],
          first: [180000, 390],
        }
      : {
          economy: [26000, 165],
          premium: [52000, 210],
          business: [100000, 255],
          first: [160000, 365],
        };
    [pointsRequired, taxesEur] = table[cabin];
  } else {
    // APAC
    const isOceania = route.distanceKm > 14000;
    const table: Record<CabinClass, [number, number]> = isOceania
      ? {
          economy: [90000, 265],
          premium: [140000, 310],
          business: [200000, 385],
          first: [310000, 460],
        }
      : {
          economy: [60000, 215],
          premium: [95000, 260],
          business: [145000, 325],
          first: [220000, 410],
        };
    [pointsRequired, taxesEur] = table[cabin];
  }

  // Keep taxes strictly lower than the cash fare for sensible redemption comparison
  const adjustedTaxes = Math.min(taxesEur, Math.max(24, Math.round(fareEur * 0.45)));
  const netCashSaved = Math.max(0, fareEur - adjustedTaxes);
  const centsPerPoint = Number(((netCashSaved / pointsRequired) * 100).toFixed(2));

  return {
    available: true,
    program,
    transferRatio: '1:1',
    pointsRequired,
    taxesEur: adjustedTaxes,
    centsPerPoint,
  };
}

function buildOverrideLookup(liveFeed?: LiveFeedPayload | null) {
  const map = new Map<string, LiveFeedPayload['overrides'][number]>();
  if (!liveFeed || liveFeed.source !== 'live') return map;
  for (const ov of liveFeed.overrides) {
    map.set(`${ov.routeId}:${ov.cabin}`, ov);
  }
  return map;
}

export function getResolvedDeals(
  editionId: EditionId,
  cabin: CabinClass,
  liveFeed?: LiveFeedPayload | null
): ResolvedFlightDeal[] {
  const isTodayEdition = editionId === DAILY_EDITIONS[0].id;
  const overrideMap = isTodayEdition ? buildOverrideLookup(liveFeed) : new Map();

  return FLIGHT_ROUTES.map((route) => {
    const rawOffer = route.cabins[cabin];
    const delta = route.editionDelta?.[editionId] ?? 0;
    const liveOverride = overrideMap.get(`${route.id}:${cabin}`);

    const fareEur = liveOverride
      ? liveOverride.fareEur
      : applyEditionDelta(rawOffer.fareEur, cabin, delta);
    const typicalFareEur = rawOffer.typicalFareEur;
    const savingsEur = Math.max(0, typicalFareEur - fareEur);
    const savingsPct = Math.round((savingsEur / typicalFareEur) * 100);
    const centsPerKm = Number((fareEur / (route.distanceKm * 2)).toFixed(3));
    const usPreclearance = Boolean(route.usPreclearance);

    const adjustedAllCabins = (Object.keys(route.cabins) as CabinClass[]).reduce(
      (acc, key) => {
        const offer = route.cabins[key];
        const cabinOv = overrideMap.get(`${route.id}:${key}`);
        acc[key] = {
          ...offer,
          fareEur: cabinOv ? cabinOv.fareEur : applyEditionDelta(offer.fareEur, key, delta),
        };
        return acc;
      },
      {} as Record<CabinClass, typeof rawOffer>
    );

    const resolvedAirline = liveOverride?.airline ?? route.airline;
    const resolvedStops = liveOverride?.stops ?? route.stops;
    const resolvedStopAirport =
      liveOverride?.stops === 0 ? undefined : (liveOverride?.stopAirport ?? route.stopAirport);

    const valueIndex = computeValueIndex({
      savingsPct,
      stops: resolvedStops,
      usPreclearance,
      loungeAccess: rawOffer.loungeAccess,
      centsPerKm,
    });

    const revPoints = computeRevPointsInfo(
      { ...route, airline: resolvedAirline },
      cabin,
      fareEur
    );

    return {
      uid: `${editionId}:${route.id}:${cabin}`,
      routeId: route.id,
      editionId,
      origin: route.origin,
      originCity: AIRPORT_INFO[route.origin].city,
      destinationCode: route.destinationCode,
      destinationCity: route.destinationCity,
      destinationCountry: route.destinationCountry,
      region: route.region,
      cabin,
      airline: resolvedAirline,
      partnerAirline: liveOverride?.airline ? undefined : route.partnerAirline,
      stops: resolvedStops,
      stopAirport: resolvedStopAirport,
      totalDuration: liveOverride?.totalDuration ?? route.totalDuration,
      distanceKm: route.distanceKm,
      usPreclearance,
      outboundDate: liveOverride?.outboundDate ?? route.outboundDate,
      returnDate: liveOverride?.returnDate ?? route.returnDate,
      outboundIso: liveOverride?.outboundIso,
      returnIso: liveOverride?.returnIso,
      lastUpdated: liveOverride?.lastUpdated,
      isLiveFare: Boolean(liveOverride),
      tripNights: route.tripNights,
      outbound: {
        ...route.outbound,
        ...(liveOverride?.outbound ?? {}),
      },
      inbound: {
        ...route.inbound,
        ...(liveOverride?.inbound ?? {}),
      },
      editorialNote: route.editorialNote,
      fareEur,
      typicalFareEur,
      low90dEur: Math.min(rawOffer.low90dEur, fareEur),
      peak90dEur: Math.max(rawOffer.peak90dEur, fareEur),
      savingsEur,
      savingsPct,
      centsPerKm,
      valueIndex,
      productName: rawOffer.productName,
      baggage: rawOffer.baggage,
      seatPitch: rawOffer.seatPitch,
      loungeAccess: rawOffer.loungeAccess,
      flexibility: rawOffer.flexibility,
      revPoints,
      allCabins: adjustedAllCabins,
    };
  });
}

export function sortDeals(deals: ResolvedFlightDeal[], sortMode: SortMode): ResolvedFlightDeal[] {
  return [...deals].sort((a, b) => {
    if (sortMode === 'cheapest') {
      if (a.fareEur !== b.fareEur) return a.fareEur - b.fareEur;
      return b.valueIndex - a.valueIndex;
    }
    if (b.valueIndex !== a.valueIndex) return b.valueIndex - a.valueIndex;
    return a.fareEur - b.fareEur;
  });
}

export function getTopDealsByRegion(
  editionId: EditionId,
  cabin: CabinClass,
  airport: AirportFilter,
  sortMode: SortMode,
  revPointsOnly = false,
  liveFeed?: LiveFeedPayload | null
): Record<RegionId, ResolvedFlightDeal[]> {
  const deals = getResolvedDeals(editionId, cabin, liveFeed).filter(
    (deal) =>
      (airport === 'ALL' || deal.origin === airport) &&
      (!revPointsOnly || deal.revPoints.available)
  );

  const regions: RegionId[] = ['europe', 'apac', 'americas'];
  return regions.reduce(
    (acc, region) => {
      const regionDeals = deals.filter((d) => d.region === region);
      const sorted = sortDeals(regionDeals, sortMode);
      acc[region] = sorted.slice(0, 3);
      return acc;
    },
    {} as Record<RegionId, ResolvedFlightDeal[]>
  );
}

export function getBestOfTheBest(
  editionId: EditionId,
  cabin: CabinClass,
  airport: AirportFilter,
  revPointsOnly = false,
  liveFeed?: LiveFeedPayload | null
): ResolvedFlightDeal {
  const deals = getResolvedDeals(editionId, cabin, liveFeed).filter(
    (deal) =>
      (airport === 'ALL' || deal.origin === airport) &&
      (!revPointsOnly || deal.revPoints.available)
  );
  return sortDeals(deals, 'value')[0];
}

export function getCabinMatrixSummary(
  editionId: EditionId,
  airport: AirportFilter,
  revPointsOnly = false,
  liveFeed?: LiveFeedPayload | null
) {
  const cabins: CabinClass[] = ['economy', 'premium', 'business', 'first'];
  const regions: RegionId[] = ['europe', 'apac', 'americas'];

  return cabins.map((cabin) => {
    const deals = getResolvedDeals(editionId, cabin, liveFeed).filter(
      (d) =>
        (airport === 'ALL' || d.origin === airport) &&
        (!revPointsOnly || d.revPoints.available)
    );
    const byRegion = regions.reduce(
      (acc, region) => {
        const top = sortDeals(
          deals.filter((d) => d.region === region),
          'value'
        )[0];
        acc[region] = top;
        return acc;
      },
      {} as Record<RegionId, ResolvedFlightDeal>
    );

    const avgSavingsPct = Math.round(
      deals.reduce((sum, d) => sum + d.savingsPct, 0) / Math.max(1, deals.length)
    );

    return {
      cabin,
      meta: CABINS.find((c) => c.id === cabin)!,
      byRegion,
      avgSavingsPct,
    };
  });
}

export function findDealByUid(
  uid: string,
  liveFeed?: LiveFeedPayload | null
): ResolvedFlightDeal | null {
  const [editionId, routeId, cabin] = uid.split(':') as [EditionId, string, CabinClass];
  if (!editionId || !routeId || !cabin) return null;
  const deals = getResolvedDeals(editionId, cabin, liveFeed);
  return deals.find((d) => d.routeId === routeId) ?? null;
}

export function formatEur(amount: number): string {
  return `€${amount.toLocaleString('en-IE')}`;
}

const MONTH_MAP: Record<string, string> = {
  Jan: '01',
  Feb: '02',
  Mar: '03',
  Apr: '04',
  May: '05',
  Jun: '06',
  Jul: '07',
  Aug: '08',
  Sep: '09',
  Oct: '10',
  Nov: '11',
  Dec: '12',
};

function formatIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function resolveBookableDates(
  outboundDisplay: string,
  tripNights: number
): { outIso: string; retIso: string } {
  const [dayRaw, monthRaw] = outboundDisplay.trim().split(/\s+/);
  const monthIdx = Math.max(0, Number(MONTH_MAP[monthRaw] ?? '01') - 1);
  const dayNum = Math.max(1, Number(dayRaw) || 15);

  const now = new Date();
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const minDate = new Date(todayMidnight);
  minDate.setDate(minDate.getDate() + 3);
  const maxDate = new Date(todayMidnight);
  maxDate.setDate(maxDate.getDate() + 320);

  // Try current year first, then next year
  let outbound = new Date(todayMidnight.getFullYear(), monthIdx, dayNum);
  if (outbound < minDate) {
    outbound = new Date(todayMidnight.getFullYear() + 1, monthIdx, dayNum);
  }
  // If still outside airline ~330-day booking horizon, fall back to 28 days from today
  if (outbound > maxDate) {
    outbound = new Date(todayMidnight);
    outbound.setDate(outbound.getDate() + 28);
  }

  const inbound = new Date(outbound);
  inbound.setDate(inbound.getDate() + Math.max(2, tripNights));

  return {
    outIso: formatIsoDate(outbound),
    retIso: formatIsoDate(inbound),
  };
}

const CABIN_QUERY_LABEL: Record<CabinClass, string> = {
  economy: '',
  premium: 'premium economy',
  business: 'business class',
  first: 'first class',
};

const AIRLINE_BOOKING_URLS: Record<string, string> = {
  'Aer Lingus': 'https://www.aerlingus.com/html/en-ie/home.html',
  Ryanair: 'https://www.ryanair.com/',
  KLM: 'https://www.klm.ie/',
  'Air France': 'https://www.airfrance.ie/',
  'Qatar Airways': 'https://www.qatarairways.com/',
  'Turkish Airlines': 'https://www.turkishairlines.com/',
  'Etihad Airways': 'https://www.etihad.com/',
  'United Airlines': 'https://www.united.com/',
  'Air Canada': 'https://www.aircanada.com/',
  'Delta Air Lines': 'https://www.delta.com/',
  'Singapore Airlines': 'https://www.singaporeair.com/',
  'Japan Airlines': 'https://www.jal.co.jp/',
  'Cathay Pacific': 'https://www.cathaypacific.com/',
  'British Airways': 'https://www.britishairways.com/',
};

export function getGoogleFlightsBookingUrl(deal: ResolvedFlightDeal): string {
  const { outIso, retIso } =
    deal.outboundIso && deal.returnIso
      ? { outIso: deal.outboundIso, retIso: deal.returnIso }
      : resolveBookableDates(deal.outboundDate, deal.tripNights);
  const cabinText = CABIN_QUERY_LABEL[deal.cabin];
  const query = [
    `Flights to ${deal.destinationCode} from ${deal.origin}`,
    `on ${outIso} through ${retIso}`,
    cabinText,
  ]
    .filter(Boolean)
    .join(' ');

  return `https://www.google.com/travel/flights?hl=en&curr=EUR&q=${encodeURIComponent(query)}`;
}

export function getAirlineDirectUrl(airline: string): string {
  return (
    AIRLINE_BOOKING_URLS[airline] ??
    `https://www.google.com/search?q=${encodeURIComponent(`${airline} official site`)}`
  );
}


