import React, { useState, useCallback, useEffect } from 'react';
import { trainingPhases } from './constants';
import type { TrainingSession } from './types';
import StartScreen from './components/StartScreen';
import TrainingPhaseScreen from './components/TrainingPhaseScreen';
import SummaryScreen from './components/SummaryScreen';
import useInteractions from './hooks/useInteractions';

const App: React.FC = () => {
    const [currentPhaseIndex, setCurrentPhaseIndex] = useState<number>(-1);
    const [totalTrainingTime, setTotalTrainingTime] = useState<number>(0);
    const [history, setHistory] = useState<TrainingSession[]>([]);
    const [sessionStats, setSessionStats] = useState<Record<string, number>>({});
    const { handleSuccess } = useInteractions();

    useEffect(() => {
        try {
            const historyString = localStorage.getItem('dartsTrainingHistory');
            if (historyString) {
                setHistory(JSON.parse(historyString));
            }
        } catch (error) {
            console.error("Failed to load training history:", error);
            setHistory([]);
        }
    }, []);

    const handleStart = useCallback(() => {
        handleSuccess();
        setTotalTrainingTime(trainingPhases.reduce((acc, phase) => acc + phase.duration, 0));
        setSessionStats({});
        setCurrentPhaseIndex(0);
    }, [handleSuccess]);

    const handleNextPhase = useCallback((stats: Record<string, number>) => {
        handleSuccess();
        setSessionStats(prev => ({ ...prev, ...stats }));
        setCurrentPhaseIndex(prev => prev + 1);
    }, [handleSuccess]);

    const handleFinish = useCallback((notes: string) => {
        handleSuccess();
        const newSession: TrainingSession = {
            date: new Date().toISOString(),
            notes: notes,
            totalTime: totalTrainingTime,
            stats: sessionStats,
        };

        try {
            const updatedHistory = [newSession, ...history].slice(0, 50); // Keep last 50 sessions
            setHistory(updatedHistory);
            localStorage.setItem('dartsTrainingHistory', JSON.stringify(updatedHistory));
        } catch (error) {
            console.error("Failed to save training session:", error);
        }
        setCurrentPhaseIndex(-1);
    }, [totalTrainingTime, history, sessionStats, handleSuccess]);

    const renderContent = () => {
        if (currentPhaseIndex === -1) {
            return <StartScreen onStart={handleStart} sessions={history} />;
        }

        if (currentPhaseIndex >= trainingPhases.length) {
            return <SummaryScreen totalTime={totalTrainingTime} onFinish={handleFinish} />;
        }

        const currentPhase = trainingPhases[currentPhaseIndex];
        const nextButtonText = trainingPhases[currentPhaseIndex + 1] 
            ? `Weiter zu ${trainingPhases[currentPhaseIndex + 1].title.split('–')[0].trim()}`
            : 'Weiter zu Cooldown';

        return (
            <TrainingPhaseScreen
                key={currentPhaseIndex}
                phase={currentPhase}
                phaseNumber={currentPhaseIndex + 1}
                totalPhases={trainingPhases.length}
                onNext={handleNextPhase}
                nextButtonText={nextButtonText}
            />
        );
    };

    return (
        <div className="bg-transparent text-white min-h-screen flex flex-col antialiased relative overflow-hidden">
            <main className="flex-grow flex flex-col p-4 pt-8">
                {renderContent()}
            </main>
        </div>
    );
};

export default App;