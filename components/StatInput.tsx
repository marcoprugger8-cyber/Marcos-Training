import React from 'react';

interface StatInputProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
}

const StatInput: React.FC<StatInputProps> = ({ label, value, onChange }) => {
    return (
        <div className="flex items-center justify-between">
            <label htmlFor={label} className="text-gray-200">{label}</label>
            <input
                id={label}
                type="number"
                inputMode="decimal"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-24 bg-black/20 border border-white/20 text-white text-base rounded-lg focus:ring-red-500 focus:border-red-500 block p-2 text-center"
                placeholder="0"
            />
        </div>
    );
};

export default StatInput;