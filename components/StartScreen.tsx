import React, { useState } from 'react';
import type { TrainingSession } from '../types';
import TrainingHistory from './TrainingHistory';
import Dashboard from './Dashboard';
import useInteractions from '../hooks/useInteractions';

interface StartScreenProps {
  onStart: () => void;
  sessions: TrainingSession[];
}

const motivationalQuotes = [
    "The only way to the top is one dart at a time.",
    "Practice doesn't make perfect. Perfect practice makes perfect.",
    "Believe you can and you're halfway there.",
    "Your biggest opponent is yourself."
];

type View = 'history' | 'dashboard';

const StartScreen: React.FC<StartScreenProps> = ({ onStart, sessions }) => {
    const quote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
    const [activeView, setActiveView] = useState<View>('history');
    const { handlePress } = useInteractions();

    const handleStartClick = () => {
        handlePress();
        onStart();
    };

    const handleViewChange = (view: View) => {
        handlePress();
        setActiveView(view);
    };

    return (
        <div className="w-full max-w-md mx-auto text-center flex flex-col items-center justify-between h-full">
            <div className="animate-fade-in mt-8">
                <h1 className="text-4xl sm:text-5xl font-bold mb-4">Let’s train, Marco 🎯</h1>
                <p className="text-gray-400 mb-12 italic">"{quote}"</p>
                <button
                    onClick={handleStartClick}
                    className="bg-red-700 text-white font-bold py-4 px-8 rounded-full text-xl shadow-lg animate-pulse-slow"
                >
                    Training starten
                </button>
            </div>

            {sessions.length > 0 && (
                 <div className="w-full mt-12 mb-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 animate-fade-in">
                    <div className="flex justify-center border-b border-white/20 mb-4">
                        <button 
                            onClick={() => handleViewChange('history')}
                            className={`px-6 pb-2 font-bold text-lg transition-colors duration-200 ${activeView === 'history' ? 'text-red-500 border-b-2 border-red-500' : 'text-gray-300 hover:text-white'}`}
                        >
                            Verlauf
                        </button>
                        <button 
                            onClick={() => handleViewChange('dashboard')}
                            className={`px-6 pb-2 font-bold text-lg transition-colors duration-200 ${activeView === 'dashboard' ? 'text-red-500 border-b-2 border-red-500' : 'text-gray-300 hover:text-white'}`}
                        >
                            Dashboard
                        </button>
                    </div>
                     {activeView === 'history' ? <TrainingHistory sessions={sessions} /> : <Dashboard sessions={sessions} />}
                </div>
            )}
           
        </div>
    );
};

export default StartScreen;