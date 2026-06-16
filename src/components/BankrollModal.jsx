import { useState, useRef, useEffect } from 'react';
import { X } from 'lucide-react';

export default function BankrollModal({ currentValue, onSave, onClose }) {
  const [value, setValue] = useState(currentValue.toString());
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
    inputRef.current?.select();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const num = parseFloat(value);
    if (!Number.isFinite(num) || num < 0) return;
    onSave(num);
  };

  // Close on Escape
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-armor/40 backdrop-blur-sm animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Edit bankroll"
    >
      <div className="bg-white rounded-2xl shadow-xl border border-catacomb/50 w-full max-w-sm mx-4 p-6 animate-fade-in">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-armor">Edit Bankroll</h2>
          <button
            type="button"
            onClick={onClose}
            className="focus-ring text-meteorite/40 hover:text-armor transition-colors p-1 rounded cursor-pointer"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="bankroll-input" className="block text-xs font-semibold text-armor mb-1">
            Starting bankroll
          </label>
          <input
            id="bankroll-input"
            ref={inputRef}
            type="number"
            step="0.01"
            min="0"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="focus-ring w-full rounded-lg border border-catacomb bg-pearl/50 px-3 py-2.5 text-sm text-armor transition-colors hover:border-meteorite/30 focus:border-ruby mb-4"
            required
          />

          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="focus-ring flex-1 text-sm font-medium text-meteorite border border-catacomb rounded-xl px-4 py-2.5 hover:bg-pearl transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="focus-ring flex-1 text-sm font-semibold text-white bg-ruby rounded-xl px-4 py-2.5 hover:bg-ruby-hover transition-colors cursor-pointer"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
