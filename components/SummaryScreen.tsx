import React, { useState } from 'react';
import useInteractions from '../hooks/useInteractions';

interface SummaryScreenProps {
  totalTime: number;
  onFinish: (notes: string) => void;
}

const SummaryScreen: React.FC<SummaryScreenProps> = ({ totalTime, onFinish }) => {
  const [notes, setNotes] = useState('');
  const { handlePress } = useInteractions();

  const formatTime = (timeInSeconds: number) => {
    const hours = Math.floor(timeInSeconds / 3600);
    const minutes = Math.floor((timeInSeconds % 3600) / 60);
    let timeString = '';
    if (hours > 0) timeString += `${hours}h `;
    if (minutes > 0) timeString += `${minutes}min`;
    return timeString.trim();
  };

  const handleFinish = () => {
    handlePress();
    onFinish(notes);
  };

  return (
    <div className="w-full max-w-md mx-auto text-center flex flex-col h-full justify-center animate-fade-in">
      <h1 className="text-4xl font-bold mb-4">Gut gemacht!</h1>
      <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-xl mb-6">
        <p className="text-lg text-gray-300">Gesamttrainingszeit</p>
        <p className="text-4xl font-bold text-white">{formatTime(totalTime)}</p>
      </div>
      
      <div className="w-full mb-6 text-left">
          <label htmlFor="notes" className="block mb-2 text-sm font-medium text-gray-300">
              Wie lief’s heute?
          </label>
          <textarea
              id="notes"
              rows={5}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-white/5 backdrop-blur-md border border-white/20 text-white text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block p-2.5 placeholder-gray-400"
              placeholder="Notizen zum heutigen Training, Average, Doppelquote, Gefühl..."
          ></textarea>
      </div>

      <button
        onClick={handleFinish}
        className="w-full bg-red-700 hover:bg-red-600 text-white font-bold py-3 px-4 rounded-full transition-colors duration-200"
      >
        Training speichern
      </button>
    </div>
  );
};

export default SummaryScreen;