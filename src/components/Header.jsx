import { TrendingUp, BarChart3 } from 'lucide-react';

export default function Header({ onEditBankroll }) {
  return (
    <header className="mb-8 flex items-start justify-between gap-4 flex-wrap">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-ruby px-2.5 py-1 rounded-md tracking-wide uppercase">
            <BarChart3 size={13} />
            P&L Tracker
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-armor leading-tight">
          Sports Betting Dashboard
        </h1>
        <p className="text-meteorite/70 text-sm mt-1">
          Track your bankroll, ROI, and win rate in one clean view. Everything stays on this device.
        </p>
      </div>
      <button
        type="button"
        onClick={onEditBankroll}
        className="focus-ring inline-flex items-center gap-1.5 text-sm font-medium text-meteorite border border-catacomb bg-white rounded-lg px-3.5 py-2 hover:bg-pearl transition-colors cursor-pointer"
        id="edit-bankroll-btn"
      >
        <TrendingUp size={15} />
        Edit bankroll
      </button>
    </header>
  );
}
