import { Wallet, TrendingUp, Target, Percent } from 'lucide-react';
import { formatCurrency, formatPL, formatPercent } from '../utils/format';

const METRIC_CARDS = [
  {
    key: 'bankroll',
    label: 'Current Bankroll',
    icon: Wallet,
    getValue: (m) => formatCurrency(m.currentBankroll),
    getSub: (m) => `Started at ${formatCurrency(m.initialBankroll)}`,
    getColor: () => 'text-armor',
  },
  {
    key: 'pnl',
    label: 'Total P&L',
    icon: TrendingUp,
    getValue: (m) => formatPL(m.totalPL),
    getSub: (m) => `Pending risk ${formatCurrency(m.pendingRisk)}`,
    getColor: (m) =>
      m.totalPL > 0 ? 'text-win' : m.totalPL < 0 ? 'text-loss' : 'text-armor',
  },
  {
    key: 'winrate',
    label: 'Win Rate',
    icon: Target,
    getValue: (m) => `${m.winRate.toFixed(1)}%`,
    getSub: (m) => `${m.wins}W · ${m.losses}L · ${m.pending}P`,
    getColor: () => 'text-armor',
  },
  {
    key: 'roi',
    label: 'ROI',
    icon: Percent,
    getValue: (m) => formatPercent(m.roi),
    getSub: (m) => `${formatCurrency(m.totalStakedResolved)} staked (resolved)`,
    getColor: (m) =>
      m.roi > 0 ? 'text-win' : m.roi < 0 ? 'text-loss' : 'text-armor',
  },
];

export default function MetricsGrid({ metrics }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {METRIC_CARDS.map((card, i) => {
        const Icon = card.icon;
        return (
          <article
            key={card.key}
            className="animate-fade-in bg-white rounded-2xl border border-catacomb/50 shadow-sm p-5 card-hover"
            style={{ animationDelay: `${i * 60}ms` }}
            id={`metric-${card.key}`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-meteorite/60 uppercase tracking-wide">
                {card.label}
              </span>
              <span className="w-8 h-8 rounded-lg bg-ruby/8 flex items-center justify-center">
                <Icon size={16} className="text-ruby" />
              </span>
            </div>
            <p className={`text-2xl font-extrabold ${card.getColor(metrics)} leading-none`}>
              {card.getValue(metrics)}
            </p>
            <p className="text-xs text-meteorite/50 mt-1.5">
              {card.getSub(metrics)}
            </p>
          </article>
        );
      })}
    </div>
  );
}
