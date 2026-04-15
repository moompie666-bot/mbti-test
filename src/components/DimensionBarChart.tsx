import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Cell,
  ResponsiveContainer,
  LabelList,
} from 'recharts';
import { TestResult } from '../types';

interface DimensionBarChartProps {
  result: TestResult;
}

const dimensionConfig = [
  { key: 'EI' as const, label: 'E/I', colorLeft: '#4299E1', colorRight: '#4299E1' },
  { key: 'SN' as const, label: 'S/N', colorLeft: '#48BB78', colorRight: '#48BB78' },
  { key: 'TF' as const, label: 'T/F', colorLeft: '#ED8936', colorRight: '#ED8936' },
  { key: 'JP' as const, label: 'J/P', colorLeft: '#9F7AEA', colorRight: '#9F7AEA' },
];

export function DimensionBarChart({ result }: DimensionBarChartProps) {
  const data = dimensionConfig.map((dim) => {
    const dimScore = result.dimensions[dim.key];
    const leftLabel = dimScore.leftLabel;
    const rightLabel = dimScore.rightLabel;
    const leftValue = dimScore.left;
    const rightValue = dimScore.right;

    return {
      name: dim.label,
      leftLabel,
      rightLabel,
      leftValue,
      rightValue,
      leftPercent: leftValue,
      rightPercent: rightValue,
    };
  });

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
          barCategoryGap="25%"
        >
          <XAxis type="number" domain={[0, 100]} hide />
          <YAxis
            type="category"
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#6B7280', fontSize: 14, fontWeight: 600 }}
            width={50}
          />
          <Bar
            dataKey="leftPercent"
            stackId="a"
            fill="#E5E7EB"
            radius={[0, 0, 0, 0]}
          >
            {data.map((_, index) => (
              <Cell key={`left-${index}`} fill="#E5E7EB" />
            ))}
            <LabelList
              dataKey="leftLabel"
              position="insideLeft"
              offset={8}
              fill="#6B7280"
              fontSize={12}
              fontWeight={500}
            />
          </Bar>
          <Bar
            dataKey="rightPercent"
            stackId="a"
            radius={[0, 4, 4, 0]}
            background={{ fill: 'transparent' }}
          >
            {data.map((entry, index) => {
              const isDominant = entry.rightValue > entry.leftValue;
              return (
                <Cell
                  key={`right-${index}`}
                  fill={isDominant ? '#4299E1' : '#93C5FD'}
                />
              );
            })}
            <LabelList
              dataKey="rightLabel"
              position="insideRight"
              offset={8}
              fill="#FFFFFF"
              fontSize={12}
              fontWeight={600}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Custom Legend */}
      <div className="flex justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-gray-200" />
          <span className="text-xs text-gray-500">外向/感觉/思考/判断</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-blue-400" />
          <span className="text-xs text-gray-500">你的倾向</span>
        </div>
      </div>
    </div>
  );
}
