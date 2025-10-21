import React, { useState } from 'react';
import type { TrainingPhase } from '../types';
import Timer from './Timer';
import StatInput from './StatInput';
import useInteractions from '../hooks/useInteractions';

interface TrainingPhaseScreenProps {
  phase: TrainingPhase;
  phaseNumber: number;
  totalPhases: number;
  onNext: (stats: Record<string, number>) => void;
  nextButtonText: string;
}

const TrainingPhaseScreen: React.FC<TrainingPhaseScreenProps> = ({
  phase,
  phaseNumber,
  totalPhases,
  onNext,
  nextButtonText
}) => {
  const [stats, setStats] = useState<Record<string, string>>({});
  const { handlePress } = useInteractions();

  const handleStatChange = (key: string, value: string) => {
      setStats(prev => ({...prev, [key]: value}));
  };

  const handleNext = () => {
    handlePress();
    const numericStats: Record<string, number> = {};
    if (phase.statsToTrack) {
        for (const statDef of phase.statsToTrack) {
            const value = parseFloat(stats[statDef.key] || '0');
            numericStats[statDef.key] = isNaN(value) ? 0 : value;
        }
    }
    onNext(numericStats);
  };

  const isLastPhase = phase.title.includes('Cooldown');
  const buttonText = isLastPhase ? "Training abschließen ✅" : nextButtonText;
  const progressPercentage = (phaseNumber / totalPhases) * 100;

  return (
    <div className="w-full max-w-md mx-auto flex flex-col h-full animate-slide-in-from-right">
        {/* Progress Bar */}
        <div className="w-full bg-gray-700 rounded-full h-2 mb-4">
            <div 
                className="bg-red-600 h-2 rounded-full transition-all duration-500 ease-out" 
                style={{width: `${progressPercentage}%`}}
            ></div>
        </div>

        <div className="text-center mb-4">
            <p className="text-red-500 font-bold">Phase {phaseNumber} / {totalPhases}</p>
            <h1 className="text-3xl font-bold">{phase.title}</h1>
        </div>
      
        <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-xl my-4 flex-grow overflow-y-auto">
            <ul className="space-y-3 list-disc list-inside text-gray-200">
                {phase.description.map((item, index) => (
                    <li 
                        key={index}
                        className="animate-fade-in-up-stagger"
                        style={{ animationDelay: `${150 * (index + 1)}ms` }}
                    >
                        {item}
                    </li>
                ))}
            </ul>
            <div className="mt-6 pt-4 border-t border-white/20">
                <p className="text-center">
                    <span className="text-xl">🎯</span> <strong className="text-white">Ziel:</strong> <em className="text-gray-300">{phase.goal}</em>
                </p>
            </div>
            
            {phase.statsToTrack && phase.statsToTrack.length > 0 && (
                <div className="mt-6 pt-4 border-t border-white/20">
                    <h3 className="text-lg font-bold text-white mb-3 text-center">Statistiken erfassen</h3>
                    <div className="space-y-4">
                        {phase.statsToTrack.map(statDef => (
                           <StatInput 
                                key={statDef.key}
                                label={statDef.label}
                                value={stats[statDef.key] || ''}
                                onChange={(value) => handleStatChange(statDef.key, value)}
                           />
                        ))}
                    </div>
                </div>
            )}
        </div>

        <Timer duration={phase.duration} />
        
        {/* Spacer for the floating button */}
        <div className="h-20"></div>

        {/* Floating Action Button */}
        <div className="fixed bottom-4 left-4 right-4 max-w-md mx-auto z-10">
             <button
                onClick={handleNext}
                className="w-full bg-red-700 hover:bg-red-600 text-white font-bold py-4 px-4 rounded-full shadow-lg transform transition-transform active:scale-95"
            >
                {buttonText}
            </button>
        </div>
    </div>
  );
};

export default TrainingPhaseScreen;