import React from 'react';
import type { TrainingSession } from '../types';

interface TrainingHistoryProps {
  sessions: TrainingSession[];
}

const statLabels: Record<string, string> = {
    hundredPlus: '100+ Würfe',
    doublesHit: 'Getroffene Doppel',
    doublesAttempted: 'Versuchte Doppel',
    matchAvg: 'Match Average',
    firstNineAvg: 'First 9 Avg.',
    matchCheckoutPercentage: 'Match Checkout %'
};

const StatDisplay: React.FC<{label: string, value: string | number}> = ({label, value}) => (
    <div>
        <span className="text-xs text-gray-400 block">{label}</span>
        <span className="font-semibold text-white text-base">{value}</span>
    </div>
);


const TrainingHistory: React.FC<TrainingHistoryProps> = ({ sessions }) => {
  if (sessions.length === 0) {
    return null;
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const formatTime = (timeInSeconds: number) => {
    const hours = Math.floor(timeInSeconds / 3600);
    const minutes = Math.floor((timeInSeconds % 3600) / 60);
    let timeString = '';
    if (hours > 0) timeString += `${hours}h `;
    if (minutes > 0) timeString += `${minutes}min`;
    return timeString.trim() || '0min';
  };

  return (
    <div className="w-full max-w-md mx-auto text-left">
      <div className="space-y-3 max-h-72 overflow-y-auto p-1 pr-2">
        {sessions.map((session, index) => {
            const stats = session.stats;
            let checkoutQuote = null;
            if (stats && typeof stats.doublesHit === 'number' && typeof stats.doublesAttempted === 'number' && stats.doublesAttempted > 0) {
                checkoutQuote = ((stats.doublesHit / stats.doublesAttempted) * 100).toFixed(1);
            }

            return (
                <div key={index} className="bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-xl">
                    <div className="flex justify-between items-center mb-2">
                    <p className="font-bold text-red-500">{formatDate(session.date)}</p>
                    <p className="text-sm text-gray-400">{formatTime(session.totalTime)}</p>
                    </div>
                    {session.notes && <p className="text-gray-300 text-sm whitespace-pre-wrap mb-3">{session.notes}</p>}
                    
                    {stats && Object.keys(stats).length > 0 && (
                        <div className={`mt-3 pt-3 grid grid-cols-2 gap-x-4 gap-y-2 ${session.notes ? 'border-t border-white/20' : ''}`}>
                             {Object.entries(stats).map(([key, value]) => {
                                if (key === 'doublesHit' || key === 'doublesAttempted') return null;
                                return <StatDisplay key={key} label={statLabels[key] || key} value={String(value)} />
                            })}
                            {checkoutQuote !== null && (
                                <StatDisplay label="Checkout-Quote" value={`${checkoutQuote}%`} />
                            )}
                        </div>
                    )}
                     {!session.notes && (!stats || Object.keys(stats).length === 0) && (
                        <p className="text-gray-500 text-sm italic">Keine Notizen oder Statistiken.</p>
                     )}
                </div>
            )
        })}
      </div>
    </div>
  );
};

export default TrainingHistory;