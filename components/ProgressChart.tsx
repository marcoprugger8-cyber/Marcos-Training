import React from 'react';

export interface ChartDataPoint {
    label: string;
    value: number;
}

interface ProgressChartProps {
    title: string;
    data: ChartDataPoint[];
    color?: string;
    unit?: string;
}

const ProgressChart: React.FC<ProgressChartProps> = ({ title, data, color = '#C80000', unit = '' }) => {
    if (data.length < 2) return null;

    const width = 300;
    const height = 150;
    const padding = 20;
    
    const values = data.map(d => d.value);
    const minVal = Math.min(...values);
    const maxVal = Math.max(...values);
    const valueRange = maxVal - minVal;

    // Avoid division by zero if all values are the same
    const effectiveRange = valueRange === 0 ? 1 : valueRange;

    const getX = (index: number) => padding + (index / (data.length - 1)) * (width - 2 * padding);
    const getY = (value: number) => height - padding - ((value - minVal) / effectiveRange) * (height - 2 * padding);
    
    const pathData = data.map((point, i) => {
        const x = getX(i);
        const y = getY(point.value);
        return `${i === 0 ? 'M' : 'L'} ${x},${y}`;
    }).join(' ');

    const lastPoint = data[data.length - 1];
    
    return (
        <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
            <h3 className="text-white font-bold text-center mb-2">{title}</h3>
            <div className="relative">
                <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
                    {/* Y-Axis Labels */}
                    <text x={padding - 5} y={padding + 4} textAnchor="end" fill="#9CA3AF" fontSize="8" textRendering="geometricPrecision">{maxVal.toFixed(0)}{unit}</text>
                    <text x={padding - 5} y={height - padding + 4} textAnchor="end" fill="#9CA3AF" fontSize="8" textRendering="geometricPrecision">{minVal.toFixed(0)}{unit}</text>

                    {/* Dotted Grid Lines */}
                    <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="#4B5563" strokeWidth="0.5" strokeDasharray="2,2" />
                    <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#4B5563" strokeWidth="0.5" />

                    {/* Data Path */}
                    <path d={pathData} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

                    {/* Data Points */}
                    {data.map((point, i) => (
                        <circle key={i} cx={getX(i)} cy={getY(point.value)} r="2" fill={color} />
                    ))}

                    {/* Last Value Indicator */}
                    <g transform={`translate(${getX(data.length - 1)}, ${getY(lastPoint.value)})`}>
                        <circle r="4" fill={color} stroke="black" strokeWidth="1" />
                        <text
                            x={-8}
                            y={-8}
                            textAnchor="end"
                            fill="white"
                            fontSize="10"
                            className="font-bold"
                            textRendering="geometricPrecision"
                        >
                            {lastPoint.value.toFixed(1)}{unit}
                        </text>
                    </g>
                </svg>
            </div>
        </div>
    );
};

export default ProgressChart;