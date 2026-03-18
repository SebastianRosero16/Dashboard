"use client";

export default function WeeklyRevenueCard() {
  return (
    <div className="bg-white rounded-2xl px-4 py-3 shadow-sm flex items-center justify-between min-w-0">
      <div>
        <p className="text-xs text-gray-400 mb-0.5">Weekly Revenue</p>
        <p className="text-xl font-bold text-gray-900">+3,945 USD</p>
      </div>
      <span className="bg-[#1a7a4a] text-white text-xs px-3 py-1.5 rounded-full font-semibold shrink-0">
        +12.8%
      </span>
    </div>
  );
}
