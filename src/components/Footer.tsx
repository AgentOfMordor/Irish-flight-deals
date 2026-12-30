import { AIRPORT_INFO } from '../data/flights';
import { AirportCode } from '../types/flight';

interface FooterProps {
  onSelectAirport: (airport: AirportCode) => void;
}

export function Footer({ onSelectAirport }: FooterProps) {
  const airports: AirportCode[] = ['DUB', 'ORK', 'SNN'];

  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {airports.map((code) => {
            const info = AIRPORT_INFO[code];
            return (
              <div key={code} className="space-y-1.5">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-sm font-semibold text-slate-950">{info.code}</span>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectAirport(code);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="font-display text-sm font-bold text-slate-900 hover:text-emerald-700 transition-colors cursor-pointer"
                  >
                    {info.name}
                  </button>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{info.highlight}</p>
              </div>
            );
          })}
        </div>

        <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            ÉireFare Daily Irish Flight Digest · Ranked by return fare against 90-day seasonal averages, direct routing, and included baggage.
          </div>
          <div className="flex items-center gap-5 shrink-0">
            <a href="#top-pick" className="hover:text-slate-900 transition-colors">
              Top Pick
            </a>
            <a href="#europe" className="hover:text-slate-900 transition-colors">
              Europe
            </a>
            <a href="#apac" className="hover:text-slate-900 transition-colors">
              APAC
            </a>
            <a href="#americas" className="hover:text-slate-900 transition-colors">
              Americas
            </a>
            <a href="#cabin-guide" className="hover:text-slate-900 transition-colors">
              Cabin Matrix
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
