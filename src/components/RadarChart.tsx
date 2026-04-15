import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from 'recharts';
import { TestResult } from '../types';

interface RadarChartProps {
  result: TestResult;
}

export function RadarChartComponent({ result }: RadarChartProps) {
  const data = [
    { axis: 'E', value: result.dimensions.EI.left },
    { axis: 'I', value: result.dimensions.EI.right },
    { axis: 'S', value: result.dimensions.SN.left },
    { axis: 'N', value: result.dimensions.SN.right },
    { axis: 'T', value: result.dimensions.TF.left },
    { axis: 'F', value: result.dimensions.TF.right },
    { axis: 'J', value: result.dimensions.JP.left },
    { axis: 'P', value: result.dimensions.JP.right },
  ];

  const axisFillers = ['#4299E1', '#4299E1', '#48BB78', '#48BB78', '#ED8936', '#ED8936', '#9F7AEA', '#9F7AEA'];

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
          <PolarGrid stroke="#E5E7EB" />
          <PolarAngleAxis
            dataKey="axis"
            tick={{ fill: '#6B7280', fontSize: 13, fontWeight: 600 }}
          />
          <Radar
            name="Score"
            dataKey="value"
            stroke="#2D5A8E"
            fill="#2D5A8E"
            fillOpacity={0.25}
            strokeWidth={2}
          />
          {/* Custom dots for each point */}
          {data.map((entry, index) => (
            <circle
              key={index}
              cx={0}
              cy={0}
              r={0}
              fill={axisFillers[index]}
            />
          ))}
        </RadarChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-2 mt-4 text-xs text-gray-500">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-blue-400" />
          <span>E: {result.dimensions.EI.left}%</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-blue-400" />
          <span>I: {result.dimensions.EI.right}%</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-green-400" />
          <span>S: {result.dimensions.SN.left}%</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-green-400" />
          <span>N: {result.dimensions.SN.right}%</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-orange-400" />
          <span>T: {result.dimensions.TF.left}%</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-orange-400" />
          <span>F: {result.dimensions.TF.right}%</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-purple-400" />
          <span>J: {result.dimensions.JP.left}%</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-purple-400" />
          <span>P: {result.dimensions.JP.right}%</span>
        </div>
      </div>
    </div>
  );
}
