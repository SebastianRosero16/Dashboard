"use client";
import { ArrowUpRight, ArrowDownLeft } from "lucide-react";
import {
  AreaChart, Area, ResponsiveContainer, Tooltip,
  CartesianGrid, YAxis,
} from "recharts";

const data = [
  { v: 24000 },
  { v: 34000 },
  { v: 22000 },
  { v: 38000 },
  { v: 26000 },
  { v: 35000 },
  { v: 20000 },
  { v: 28000 },
  { v: 32678 },
];

export default function TotalBalanceCard() {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-semibold text-gray-800 text-sm">Payment Goal</p>
          <p className="text-xs text-gray-400 mt-0.5">Total amount goal</p>
        </div>
        <button className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200">
          <ArrowUpRight size={15} />
        </button>
      </div>

      <div className="text-center">
        <p className="text-xs text-gray-400 mb-1">Total Balance</p>
        <p className="text-3xl font-bold text-gray-900">$32,678.90</p>
      </div>

      {/* Area Chart */}
      <div style={{ height: 80 }} className="w-full -mx-1">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="balGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1a7a4a" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#1a7a4a" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid
              horizontal={true}
              vertical={false}
              stroke="#e5e7eb"
              strokeDasharray="4 4"
            />
            <YAxis domain={["dataMin - 4000", "dataMax + 2000"]} hide />
            <Tooltip
              contentStyle={{
                borderRadius: 8,
                border: "none",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                fontSize: 11,
              }}
              formatter={(v) => [`$${Number(v).toLocaleString()}`, ""]}
            />
            <Area
              type="monotoneX"
              dataKey="v"
              stroke="#1a7a4a"
              strokeWidth={2.5}
              fill="url(#balGrad)"
              dot={false}
              activeDot={{ r: 4, fill: "#1a7a4a" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Buttons */}
      <div className="flex gap-2">
        <button className="flex-1 flex items-center justify-center gap-1.5 bg-[#1a7a4a] text-white rounded-full py-2.5 text-sm font-semibold hover:bg-[#155f39] transition-colors">
          <ArrowUpRight size={14} /> Send
        </button>
        <button className="flex-1 flex items-center justify-center gap-1.5 bg-gray-100 text-gray-700 rounded-full py-2.5 text-sm font-medium hover:bg-gray-200 transition-colors">
          <ArrowDownLeft size={14} /> Receive
        </button>
      </div>
    </div>
  );
}
