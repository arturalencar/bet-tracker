import { useMemo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { formatCurrency } from '../utils/format';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white rounded-xl border border-catacomb shadow-lg px-3 py-2">
      <p className="text-xs text-meteorite/60 mb-0.5">{label}</p>
      <p className="text-sm font-bold text-armor">
        {formatCurrency(payload[0].value)}
      </p>
    </div>
  );
}

export default function BankrollChart({ bets, initialBankroll }) {
  const data = useMemo(() => {
    // Build cumulative bankroll data from resolved bets sorted by date
    const resolved = bets
      .filter((b) => b.status !== 'pending')
      .sort((a, b) => new Date(a.date + 'T00:00:00') - new Date(b.date + 'T00:00:00'));

    if (resolved.length === 0) return [];

    let running = initialBankroll;
    const points = [{ name: 'Start', value: initialBankroll }];

    for (const bet of resolved) {
      if (bet.status === 'win') {
        running += bet.stake * bet.odd - bet.stake;
      } else {
        running -= bet.stake;
      }

      const dateLabel = new Date(bet.date + 'T00:00:00').toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
      });

      points.push({ name: dateLabel, value: parseFloat(running.toFixed(2)) });
    }

    return points;
  }, [bets, initialBankroll]);

  const hasData = data.length > 0;

  return (
    <div className="bg-white rounded-2xl border border-catacomb/50 shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold text-armor">Bankroll trend</h2>
        <span className="text-xs text-meteorite/50">Cumulative</span>
      </div>

      {hasData ? (
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="bankrollGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#70000E" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#70000E" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#DCD7D4" vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: '#2C2929' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: '#2C2929' }}
                axisLine={false}
                tickLine={false}
                width={50}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#70000E"
                strokeWidth={2}
                fill="url(#bankrollGrad)"
                dot={{ r: 3, fill: '#70000E', strokeWidth: 0 }}
                activeDot={{ r: 5, fill: '#70000E', strokeWidth: 2, stroke: '#fff' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="h-56 flex items-center justify-center border border-dashed border-catacomb rounded-xl">
          <div className="text-center">
            <p className="text-sm text-meteorite/40">No resolved bets yet.</p>
            <p className="text-xs text-meteorite/30 mt-1">
              Starting bankroll: {formatCurrency(initialBankroll)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
