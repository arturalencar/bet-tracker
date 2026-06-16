import { useState, useMemo, useCallback } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import Header from './components/Header';
import MetricsGrid from './components/MetricsGrid';
import BetForm from './components/BetForm';
import BankrollChart from './components/BankrollChart';
import BetHistory from './components/BetHistory';
import BankrollModal from './components/BankrollModal';

export default function App() {
    const [initialBankroll, setInitialBankroll] = useLocalStorage(
        'initialBankroll',
        1000,
    );
    const [bets, setBets] = useLocalStorage('bets', []);
    const [showModal, setShowModal] = useState(false);

    // ── Derived metrics via useMemo ──────────────────────────
    const metrics = useMemo(() => {
        let totalPL = 0;
        let totalStakedResolved = 0;
        let pendingRisk = 0;
        let wins = 0;
        let losses = 0;
        let pending = 0;

        for (const bet of bets) {
            if (bet.status === 'win') {
                totalPL += bet.stake * bet.odd - bet.stake;
                totalStakedResolved += bet.stake;
                wins++;
            } else if (bet.status === 'loss') {
                totalPL -= bet.stake;
                totalStakedResolved += bet.stake;
                losses++;
            } else {
                pendingRisk += bet.stake;
                pending++;
            }
        }

        const resolved = wins + losses;
        const winRate = resolved > 0 ? (wins / resolved) * 100 : 0;
        const roi =
            totalStakedResolved > 0 ? (totalPL / totalStakedResolved) * 100 : 0;
        const currentBankroll = initialBankroll + totalPL;

        return {
            initialBankroll,
            currentBankroll,
            totalPL,
            totalStakedResolved,
            pendingRisk,
            wins,
            losses,
            pending,
            winRate,
            roi,
        };
    }, [bets, initialBankroll]);

    // ── Handlers ─────────────────────────────────────────────
    const handleAddBet = useCallback(
        ({ description, stake, odd, date }) => {
            const newBet = {
                id: crypto.randomUUID(),
                description,
                stake,
                odd,
                status: 'pending',
                date,
            };
            setBets((prev) => [newBet, ...prev]);
        },
        [setBets],
    );

    const handleUpdateStatus = useCallback(
        (id, newStatus) => {
            setBets((prev) =>
                prev.map((bet) =>
                    bet.id === id ? { ...bet, status: newStatus } : bet,
                ),
            );
        },
        [setBets],
    );

    const handleDeleteBet = useCallback(
        (id) => {
            setBets((prev) => prev.filter((bet) => bet.id !== id));
        },
        [setBets],
    );

    const handleSaveBankroll = useCallback(
        (value) => {
            setInitialBankroll(value);
            setShowModal(false);
        },
        [setInitialBankroll],
    );

    return (
        <div className="min-h-screen bg-pearl">
            <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
                <Header onEditBankroll={() => setShowModal(true)} />

                <MetricsGrid metrics={metrics} />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
                    <BetForm onAddBet={handleAddBet} />
                    <BankrollChart
                        bets={bets}
                        initialBankroll={initialBankroll}
                    />
                </div>

                <BetHistory
                    bets={bets}
                    onUpdateStatus={handleUpdateStatus}
                    onDeleteBet={handleDeleteBet}
                />
            </main>

            {showModal && (
                <BankrollModal
                    currentValue={initialBankroll}
                    onSave={handleSaveBankroll}
                    onClose={() => setShowModal(false)}
                />
            )}
        </div>
    );
}
