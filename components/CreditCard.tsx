"use client";
import { ArrowUpRight, CreditCard as CreditIcon } from "lucide-react";

const avatars = [
  "https://i.pravatar.cc/80?img=51",
  "https://i.pravatar.cc/80?img=52",
  "https://i.pravatar.cc/80?img=53",
  "https://i.pravatar.cc/80?img=54",
];

export default function AmountOfCredit() {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm flex flex-col gap-4 min-w-0">
      {/* Header row */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center shrink-0">
          <CreditIcon size={18} className="text-gray-600" />
        </div>
        <div>
          <p className="font-semibold text-gray-800 text-sm">Amount of credit</p>
          <p className="text-xs text-gray-400">Total refund amount with fee</p>
        </div>
      </div>

      {/* Amount + badge */}
      <div className="flex items-center gap-3">
        <p className="text-2xl font-bold text-gray-900">$8,945.89</p>
        <span className="bg-[#1a7a4a] text-white text-xs px-3 py-1 rounded-full font-semibold shrink-0">
          +12.8%
        </span>
      </div>

      {/* Mandatory Payments sub-card */}
      <div className="bg-gray-50 rounded-2xl p-3 flex flex-col gap-3">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-semibold text-gray-800 text-sm">Mandatory Payments</p>
            <p className="text-xs text-gray-400 mt-0.5">Recent payments</p>
          </div>
          <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-500 hover:bg-gray-100 shrink-0 shadow-sm">
            <ArrowUpRight size={14} />
          </button>
        </div>

        {/* Avatars */}
        <div className="flex items-center">
          {avatars.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`user-${i}`}
              className="w-10 h-10 rounded-full border-2 border-white object-cover"
              style={{ marginLeft: i === 0 ? 0 : -10, zIndex: avatars.length - i }}
            />
          ))}
          <div
            className="w-10 h-10 rounded-full bg-[#1a7a4a] border-2 border-white flex items-center justify-center text-white text-xs font-bold"
            style={{ marginLeft: -10, zIndex: 0 }}
          >
            +2
          </div>
        </div>
      </div>
    </div>
  );
}
