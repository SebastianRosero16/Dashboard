"use client";
import { ArrowUpRight } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, LabelList,
} from "recharts";

const data = [
  { month: "JAN", value: 1800 },
  { month: "FEB", value: 4200 },
  { month: "MAR", value: 3100 },
  { month: "APR", value: 4900, label: "+17.8%" },
  { month: "MAY", value: 3600 },
  { month: "JUN", value: 4300 },
];

// Custom pill-shaped bar with diagonal stripes
const CustomBar = (props: {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  month?: string;
  value?: number;
}) => {
  const { x = 0, y = 0, width = 0, height = 0, month } = props;
  const isAPR = month === "APR";
  const baseColor = isAPR ? "#1a7a4a" : "#a8d5b5";
  const stripeColor = isAPR ? "#155f39" : "#8ec4a0";
  const r = width / 2;
  const patternId = `stripe-${month}`;

  return (
    <g>
      <defs>
        <pattern
          id={patternId}
          patternUnits="userSpaceOnUse"
          width="8"
          height="8"
          patternTransform="rotate(45)"
        >
          <rect width="8" height="8" fill={baseColor} />
          <line x1="0" y1="0" x2="0" y2="8" stroke={stripeColor} strokeWidth="3.5" />
        </pattern>
        <clipPath id={`clip-${month}`}>
          <rect x={x} y={y} width={width} height={height} rx={r} ry={r} />
        </clipPath>
      </defs>
      {/* Pill shape filled with stripe pattern */}
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={r}
        ry={r}
        fill={`url(#${patternId})`}
      />
    </g>
  );
};

// Badge label above APR bar
const CustomLabel = (props: {
  x?: number;
  y?: number;
  width?: number;
  value?: string;
}) => {
  const { x = 0, y = 0, width = 0, value } = props;
  if (!value) return null;
  const cx = x + width / 2;
  return (
    <g>
      <rect x={cx - 24} y={y - 32} width={48} height={20} rx={10} fill="#1a7a4a" />
      <text x={cx} y={y - 18} textAnchor="middle" fill="white" fontSize={10} fontWeight="700">
        {value}
      </text>
      <circle cx={cx} cy={y + 5} r={5} fill="white" stroke="#1a7a4a" strokeWidth={2} />
    </g>
  );
};

export default function EngagementChart() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm flex flex-col gap-4 h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-gray-100 rounded-lg flex items-center justify-center shrink-0">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1a7a4a" strokeWidth="2">
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <path d="M8 21h8M12 17v4" />
            </svg>
          </div>
          <p className="font-semibold text-gray-800 text-sm">Engagement Rate</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex bg-gray-100 rounded-full p-1 gap-1">
            <button className="text-xs px-3 py-1 rounded-full text-gray-500 hover:bg-white transition-colors">
              Monthly
            </button>
            <button className="text-xs px-3 py-1 rounded-full bg-[#1a7a4a] text-white font-semibold">
              Annually
            </button>
          </div>
          <button className="text-gray-400 hover:text-gray-600">
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="flex-1 min-h-0 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            barCategoryGap="35%"
            margin={{ top: 44, right: 4, left: -10, bottom: 0 }}
          >
            <CartesianGrid vertical={false} stroke="#f0f0f0" strokeDasharray="4 4" />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "#9ca3af" }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "#9ca3af" }}
              tickFormatter={(v) => `${v / 1000}k`}
              domain={[0, 5000]}
              ticks={[0, 1000, 2000, 3000, 4000, 5000]}
            />
            <Tooltip
              cursor={{ fill: "rgba(0,0,0,0.03)", radius: 8 }}
              contentStyle={{
                borderRadius: 10,
                border: "none",
                boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
                fontSize: 12,
              }}
              formatter={(value) => [`${Number(value).toLocaleString()}`, "Value"]}
            />
            <Bar
              dataKey="value"
              maxBarSize={52}
              shape={(props: object) => {
                const p = props as { x?: number; y?: number; width?: number; height?: number; month?: string; value?: number };
                return <CustomBar {...p} />;
              }}
            >
              <LabelList dataKey="label" content={<CustomLabel />} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
