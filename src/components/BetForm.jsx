import { useState } from 'react';
import { Plus } from 'lucide-react';
import { formatCurrency } from '../utils/format';

export default function BetForm({ onAddBet }) {
  const [description, setDescription] = useState('');
  const [stake, setStake] = useState('');
  const [odd, setOdd] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));

  const stakeNum = parseFloat(stake) || 0;
  const oddNum = parseFloat(odd) || 0;
  const potentialPayout = stakeNum > 0 && oddNum > 1 ? stakeNum * oddNum : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!stake || !odd || stakeNum <= 0 || oddNum <= 1) return;

    onAddBet({
      description: description.trim() || 'Unnamed bet',
      stake: stakeNum,
      odd: oddNum,
      date,
    });

    setDescription('');
    setStake('');
    setOdd('');
    setDate(new Date().toISOString().slice(0, 10));
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl border border-catacomb/50 shadow-sm p-5"
      id="new-bet-form"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold text-armor">New bet</h2>
        <span className="text-xs text-meteorite/50">Logs as pending</span>
      </div>

      <div className="space-y-3">
        <div>
          <label htmlFor="bet-description" className="block text-xs font-semibold text-armor mb-1">
            Description
          </label>
          <input
            id="bet-description"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g. Lakers ML vs Celtics"
            maxLength={120}
            className="focus-ring w-full rounded-lg border border-catacomb bg-pearl/50 px-3 py-2 text-sm text-armor placeholder:text-meteorite/30 transition-colors hover:border-meteorite/30 focus:border-ruby"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="bet-stake" className="block text-xs font-semibold text-armor mb-1">
              Stake
            </label>
            <input
              id="bet-stake"
              type="number"
              step="0.01"
              min="0.01"
              value={stake}
              onChange={(e) => setStake(e.target.value)}
              placeholder="50"
              required
              className="focus-ring w-full rounded-lg border border-catacomb bg-pearl/50 px-3 py-2 text-sm text-armor placeholder:text-meteorite/30 transition-colors hover:border-meteorite/30 focus:border-ruby"
            />
          </div>
          <div>
            <label htmlFor="bet-odd" className="block text-xs font-semibold text-armor mb-1">
              Odds (decimal)
            </label>
            <input
              id="bet-odd"
              type="number"
              step="0.01"
              min="1.01"
              value={odd}
              onChange={(e) => setOdd(e.target.value)}
              placeholder="1.95"
              required
              className="focus-ring w-full rounded-lg border border-catacomb bg-pearl/50 px-3 py-2 text-sm text-armor placeholder:text-meteorite/30 transition-colors hover:border-meteorite/30 focus:border-ruby"
            />
          </div>
        </div>

        <div>
          <label htmlFor="bet-date" className="block text-xs font-semibold text-armor mb-1">
            Date
          </label>
          <input
            id="bet-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="focus-ring w-full rounded-lg border border-catacomb bg-pearl/50 px-3 py-2 text-sm text-armor transition-colors hover:border-meteorite/30 focus:border-ruby"
          />
        </div>

        {/* Potential payout preview */}
        <div className="flex items-center justify-between bg-pearl/70 rounded-lg px-3 py-2 border border-catacomb/30">
          <span className="text-xs font-medium text-meteorite/60">Potential payout</span>
          <span className="text-sm font-bold text-armor">{formatCurrency(potentialPayout)}</span>
        </div>

        <button
          type="submit"
          className="focus-ring w-full flex items-center justify-center gap-2 bg-ruby text-white font-semibold text-sm rounded-xl px-4 py-2.5 hover:bg-ruby-hover transition-colors cursor-pointer"
          id="submit-bet-btn"
        >
          <Plus size={16} />
          Submit bet
        </button>
      </div>
    </form>
  );
}
