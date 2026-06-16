import { useState, useMemo } from 'react';
import { Check, X, Trash2, Clock, Trophy, XCircle } from 'lucide-react';
import { formatCurrency, formatDate } from '../utils/format';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'win', label: 'Wins' },
  { key: 'loss', label: 'Losses' },
];

export default function BetHistory({ bets, onUpdateStatus, onDeleteBet }) {
  const [filter, setFilter] = useState('all');

  const counts = useMemo(() => {
    const c = { all: 0, pending: 0, win: 0, loss: 0 };
    for (const b of bets) {
      c.all++;
      c[b.status]++;
    }
    return c;
  }, [bets]);

  const filtered = useMemo(() => {
    if (filter === 'all') return bets;
    return bets.filter((b) => b.status === filter);
  }, [bets, filter]);

  return (
    <section className="bg-white rounded-2xl border border-catacomb/50 shadow-sm p-5" id="bet-history">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <h2 className="text-base font-bold text-armor">Bet history</h2>
        <div className="flex gap-1">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={`focus-ring text-xs font-medium px-2.5 py-1 rounded-lg transition-colors cursor-pointer
                ${
                  filter === f.key
                    ? 'bg-ruby text-white'
                    : 'text-meteorite/60 hover:bg-pearl border border-catacomb/50'
                }`}
              id={`filter-${f.key}`}
            >
              {f.label}{' '}
              <span className={filter === f.key ? 'text-white/70' : 'text-meteorite/30'}>
                {counts[f.key]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-meteorite/40 text-center py-10">
          No bets to show.
        </p>
      ) : (
        <ul className="space-y-2">
          {filtered.map((bet, i) => (
            <li
              key={bet.id}
              className="animate-fade-in group flex items-center gap-3 rounded-xl border border-catacomb/30 p-3 hover:border-catacomb transition-colors"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              {/* Status icon */}
              <span
                className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${
                  bet.status === 'win'
                    ? 'bg-win-bg text-win'
                    : bet.status === 'loss'
                      ? 'bg-loss-bg text-loss'
                      : 'bg-pending-bg text-pending'
                }`}
              >
                {bet.status === 'win' && <Trophy size={15} />}
                {bet.status === 'loss' && <XCircle size={15} />}
                {bet.status === 'pending' && <Clock size={15} />}
              </span>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-armor truncate">
                  {bet.description}
                </p>
                <p className="text-xs text-meteorite/50 mt-0.5">
                  {formatCurrency(bet.stake)} @ {bet.odd.toFixed(2)} · {formatDate(bet.date)}
                </p>
              </div>

              {/* Result or actions */}
              {bet.status === 'pending' ? (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onUpdateStatus(bet.id, 'win')}
                    className="focus-ring inline-flex items-center gap-1 text-xs font-semibold text-win bg-win-bg border border-win-border rounded-lg px-2.5 py-1.5 hover:bg-win-border/40 transition-colors cursor-pointer"
                    aria-label={`Mark "${bet.description}" as win`}
                  >
                    <Check size={13} />
                    Win
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateStatus(bet.id, 'loss')}
                    className="focus-ring inline-flex items-center gap-1 text-xs font-semibold text-loss bg-loss-bg border border-loss-border rounded-lg px-2.5 py-1.5 hover:bg-loss-border/40 transition-colors cursor-pointer"
                    aria-label={`Mark "${bet.description}" as loss`}
                  >
                    <X size={13} />
                    Loss
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span
                    className={`text-sm font-bold ${
                      bet.status === 'win' ? 'text-win' : 'text-loss'
                    }`}
                  >
                    {bet.status === 'win'
                      ? `+${formatCurrency(bet.stake * bet.odd - bet.stake)}`
                      : `-${formatCurrency(bet.stake)}`}
                  </span>
                  <button
                    type="button"
                    onClick={() => onDeleteBet(bet.id)}
                    className="focus-ring opacity-0 group-hover:opacity-100 text-meteorite/30 hover:text-loss transition-all p-1 rounded cursor-pointer"
                    aria-label={`Delete bet "${bet.description}"`}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
