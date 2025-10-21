import React, { useMemo } from 'react';
import type { TrainingSession } from '../types';
import ProgressChart, { type ChartDataPoint } from './ProgressChart';

interface DashboardProps {
    sessions: TrainingSession[];
}

const Dashboard: React.FC<DashboardProps> = ({ sessions }) => {
    const reversedSessions = useMemo(() => [...sessions].reverse(), [sessions]);

    const averageData: ChartDataPoint[] = useMemo(() => {
        return reversedSessions
            .filter(s => s.stats && typeof s.stats.matchAvg === 'number' && s.stats.matchAvg > 0)
            .map(s => ({
                label: new Date(s.date).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' }),
                value: s.stats!.matchAvg!,
            }));
    }, [reversedSessions]);
    
    const checkoutData: ChartDataPoint[] = useMemo(() => {
        return reversedSessions
            .filter(s => s.stats && typeof s.stats.doublesHit === 'number' && typeof s.stats.doublesAttempted === 'number' && s.stats.doublesAttempted > 0)
            .map(s => ({
                label: new Date(s.date).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' }),
                value: (s.stats!.doublesHit! / s.stats!.doublesAttempted!) * 100,
            }));
    }, [reversedSessions]);
    
    const scoringData: ChartDataPoint[] = useMemo(() => {
        return reversedSessions
            .filter(s => s.stats && typeof s.stats.hundredPlus === 'number' && s.stats.hundredPlus > 0)
            .map(s => ({
                label: new Date(s.date).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' }),
                value: s.stats!.hundredPlus!,
            }));
    }, [reversedSessions]);

    const hasData = averageData.length > 1 || checkoutData.length > 1 || scoringData.length > 1;

    if (!hasData) {
        return (
            <div className="text-center text-gray-400 mt-8 animate-fade-in">
                <p>Noch nicht genügend Daten für eine grafische Auswertung.</p>
                <p className="text-sm">Trainiere weiter, um deine Fortschritte hier zu sehen!</p>
            </div>
        );
    }
    
    return (
        <div className="w-full max-w-md mx-auto text-left space-y-8 animate-fade-in max-h-80 overflow-y-auto p-1">
            {averageData.length > 1 && (
                <ProgressChart 
                    title="Match Average Verlauf"
                    data={averageData}
                    color="#C80000"
                    unit=" Pkt"
                />
            )}
            {checkoutData.length > 1 && (
                <ProgressChart 
                    title="Checkout-Quote"
                    data={checkoutData}
                    color="#C80000"
                    unit="%"
                />
            )}
             {scoringData.length > 1 && (
                <ProgressChart 
                    title="Scoring Power (100+)"
                    data={scoringData}
                    color="#C80000"
                    unit=""
                />
            )}
        </div>
    );
};

export default Dashboard;
