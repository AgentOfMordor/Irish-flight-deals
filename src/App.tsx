import { useEffect, useMemo, useState } from 'react';
import { BestOfTheBestBanner } from './components/BestOfTheBestBanner';
import { CabinMatrix } from './components/CabinMatrix';
import { FareDetailDrawer } from './components/FareDetailDrawer';
import { FilterToolbar } from './components/FilterToolbar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { RegionSection } from './components/RegionSection';
import { WatchlistDrawer } from './components/WatchlistDrawer';
import {
  DAILY_EDITIONS,
  REGIONS,
  findDealByUid,
  getBestOfTheBest,
  getCabinMatrixSummary,
  getResolvedDeals,
  getTopDealsByRegion,
} from './data/flights';
import { loadDailyFeed } from './data/liveFeed';
import {
  AirportFilter,
  CabinClass,
  EditionId,
  LiveFeedPayload,
  ResolvedFlightDeal,
  SortMode,
} from './types/flight';

const WATCHLIST_STORAGE_KEY = 'eirefare_saved_deals_v1';

function loadSavedUids(): string[] {
  try {
    const raw = window.localStorage.getItem(WATCHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === 'string');
    }
    return [];
  } catch {
    return [];
  }
}

export default function App() {
  const [airportFilter, setAirportFilter] = useState<AirportFilter>('ALL');
  const [cabinClass, setCabinClass] = useState<CabinClass>('economy');
  const [sortMode, setSortMode] = useState<SortMode>('value');
  const [editionId, setEditionId] = useState<EditionId>('2026-12-30');
  const [revPointsOnly, setRevPointsOnly] = useState(false);
  const [liveFeed, setLiveFeed] = useState<LiveFeedPayload | null>(null);
  const [selectedDeal, setSelectedDeal] = useState<ResolvedFlightDeal | null>(null);
  const [watchlistOpen, setWatchlistOpen] = useState(false);
  const [savedUidsList, setSavedUidsList] = useState<string[]>(() => loadSavedUids());

  useEffect(() => {
    const controller = new AbortController();
    loadDailyFeed(controller.signal).then((feed) => {
      if (feed) setLiveFeed(feed);
    });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(savedUidsList));
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }, [savedUidsList]);

  const savedUidsSet = useMemo(() => new Set(savedUidsList), [savedUidsList]);

  const savedDeals = useMemo(() => {
    return savedUidsList
      .map((uid) => findDealByUid(uid, liveFeed))
      .filter((deal): deal is ResolvedFlightDeal => deal !== null);
  }, [savedUidsList, liveFeed]);

  const activeEdition = useMemo(() => {
    const base = DAILY_EDITIONS.find((e) => e.id === editionId) ?? DAILY_EDITIONS[0];
    if (editionId === DAILY_EDITIONS[0].id && liveFeed?.source === 'live') {
      return {
        ...base,
        label: liveFeed.editionLabel,
        fullDate: liveFeed.fullDate,
        publishedTime: new Date(liveFeed.fetchedAt).toLocaleTimeString('en-IE', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: 'UTC',
        }) + ' UTC',
      };
    }
    return base;
  }, [editionId, liveFeed]);

  const bestOfTheBest = useMemo(
    () => getBestOfTheBest(editionId, cabinClass, airportFilter, revPointsOnly, liveFeed),
    [editionId, cabinClass, airportFilter, revPointsOnly, liveFeed]
  );

  const topDealsByRegion = useMemo(
    () => getTopDealsByRegion(editionId, cabinClass, airportFilter, sortMode, revPointsOnly, liveFeed),
    [editionId, cabinClass, airportFilter, sortMode, revPointsOnly, liveFeed]
  );

  const cabinMatrixRows = useMemo(
    () => getCabinMatrixSummary(editionId, airportFilter, revPointsOnly, liveFeed),
    [editionId, airportFilter, revPointsOnly, liveFeed]
  );

  const handleToggleSave = (deal: ResolvedFlightDeal) => {
    setSavedUidsList((prev) =>
      prev.includes(deal.uid) ? prev.filter((id) => id !== deal.uid) : [deal.uid, ...prev]
    );
  };

  const handleRemoveSaved = (uid: string) => {
    setSavedUidsList((prev) => prev.filter((id) => id !== uid));
  };

  const handleClearSaved = () => {
    setSavedUidsList([]);
  };

  const handleResetFilters = () => {
    setAirportFilter('ALL');
    setCabinClass('economy');
    setSortMode('value');
    setRevPointsOnly(false);
  };

  const handleSwitchCabinOnRoute = (routeId: string, newCabin: CabinClass) => {
    const resolved = getResolvedDeals(editionId, newCabin, liveFeed).find(
      (d) => d.routeId === routeId
    );
    if (resolved) {
      setSelectedDeal(resolved);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        watchlistCount={savedDeals.length}
        onOpenWatchlist={() => setWatchlistOpen(true)}
      />

      <main className="flex-1">
        {/* Dominant Focal Anchor: Single Best-of-the-Best Flight Value Alert */}
        <BestOfTheBestBanner
          deal={bestOfTheBest}
          edition={activeEdition}
          airportFilter={airportFilter}
          cabinClass={cabinClass}
          revPointsOnly={revPointsOnly}
          isSaved={savedUidsSet.has(bestOfTheBest.uid)}
          onInspect={setSelectedDeal}
          onToggleSave={handleToggleSave}
          onResetFilters={handleResetFilters}
        />

        {/* Workspace Controls: Airport, Cabin Class, Ranking Mode, Daily Edition */}
        <FilterToolbar
          airport={airportFilter}
          cabin={cabinClass}
          sortMode={sortMode}
          editionId={editionId}
          revPointsOnly={revPointsOnly}
          liveFeed={liveFeed}
          onAirportChange={setAirportFilter}
          onCabinChange={setCabinClass}
          onSortModeChange={setSortMode}
          onEditionChange={setEditionId}
          onRevPointsOnlyChange={setRevPointsOnly}
        />

        {/* Regional Categories: 01. Europe, 02. APAC, 03. The Americas (Top 3 Each) */}
        <div className="pb-4">
          {REGIONS.map((region) => (
            <RegionSection
              key={region.id}
              region={region}
              deals={topDealsByRegion[region.id]}
              cabinClass={cabinClass}
              airportFilter={airportFilter}
              sortMode={sortMode}
              bestOfBestUid={bestOfTheBest.uid}
              savedUids={savedUidsSet}
              onInspect={setSelectedDeal}
              onToggleSave={handleToggleSave}
            />
          ))}
        </div>

        {/* Full-Width Cabin Class Comparison Matrix */}
        <CabinMatrix
          rows={cabinMatrixRows}
          activeCabin={cabinClass}
          airportFilter={airportFilter}
          onSelectCabin={setCabinClass}
          onInspectDeal={setSelectedDeal}
        />
      </main>

      <Footer onSelectAirport={(code) => setAirportFilter(code)} />

      {/* Slide-Over Fare Intelligence Drawer */}
      <FareDetailDrawer
        deal={selectedDeal}
        isSaved={selectedDeal ? savedUidsSet.has(selectedDeal.uid) : false}
        onClose={() => setSelectedDeal(null)}
        onToggleSave={handleToggleSave}
        onSwitchCabinOnRoute={handleSwitchCabinOnRoute}
      />

      {/* Slide-Over Saved Watchlist Drawer */}
      <WatchlistDrawer
        open={watchlistOpen}
        savedDeals={savedDeals}
        onClose={() => setWatchlistOpen(false)}
        onInspect={setSelectedDeal}
        onRemove={handleRemoveSaved}
        onClearAll={handleClearSaved}
      />
    </div>
  );
}
