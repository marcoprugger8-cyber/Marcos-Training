import React from 'react';
import { useTimer } from '../hooks/useTimer';
import useInteractions from '../hooks/useInteractions';

interface TimerProps {
  duration: number; // in seconds
}

const CircularTimer: React.FC<{
    seconds: number;
    duration: number;
    size?: number;
    strokeWidth?: number;
}> = ({ seconds, duration, size = 200, strokeWidth = 12 }) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const progress = duration > 0 ? (seconds / duration) : 0;
    const offset = circumference * (1 - progress);

    const formatTime = (timeInSeconds: number) => {
        const minutes = Math.floor(timeInSeconds / 60);
        const remainingSeconds = timeInSeconds % 60;
        return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
    };

    return (
        <div className="relative" style={{ width: size, height: size }}>
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
                <circle
                    stroke="#374151" // gray-700
                    fill="transparent"
                    strokeWidth={strokeWidth}
                    r={radius}
                    cx={size / 2}
                    cy={size / 2}
                />
                <circle
                    stroke={seconds === 0 ? "#EF4444" : "#C80000"} // red-500 : theme-red
                    fill="transparent"
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    r={radius}
                    cx={size / 2}
                    cy={size / 2}
                    style={{
                        strokeDasharray: circumference,
                        strokeDashoffset: offset,
                        transform: 'rotate(-90deg)',
                        transformOrigin: 'center',
                        transition: 'stroke-dashoffset 1s linear, stroke 0.3s',
                    }}
                />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
                 <span className={`font-bold text-5xl tabular-nums ${seconds === 0 ? 'text-red-500 animate-pulse' : 'text-white'}`}>
                    {formatTime(seconds)}
                </span>
            </div>
        </div>
    );
};

const Timer: React.FC<TimerProps> = ({ duration }) => {
  const { seconds, isRunning, start, pause, reset, duration: initialDuration } = useTimer(duration);
  const { handlePress } = useInteractions();

  const handleStartPause = () => {
    handlePress();
    isRunning ? pause() : start();
  };

  const handleReset = () => {
    handlePress();
    reset();
  };

  return (
    <div className="my-6 flex flex-col items-center">
      <CircularTimer seconds={seconds} duration={initialDuration} />
      <div className="flex justify-center space-x-4 mt-6">
        <button
          onClick={handleStartPause}
          aria-label={isRunning ? "Pause timer" : "Start timer"}
          className="w-28 bg-red-700 hover:bg-red-600 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200"
        >
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button
          onClick={handleReset}
          aria-label="Reset timer"
          className="w-28 bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default Timer;