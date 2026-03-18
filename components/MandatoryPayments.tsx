"use client";
import { ArrowUpRight } from "lucide-react";

const avatars = [
  "https://i.pravatar.cc/40?img=5",
  "https://i.pravatar.cc/40?img=6",
  "https://i.pravatar.cc/40?img=7",
  "https://i.pravatar.cc/40?img=8",
];

export default function MandatoryPayments() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-semibold text-gray-800 text-sm">Mandatory Payments</p>
          <p className="text-xs text-gray-400 mt-0.5">Recent payments</p>
        </div>
        <button className="text-gray-400 hover:text-gray-600">
          <ArrowUpRight size={16} />
        </button>
      </div>

      <div className="flex items-center">
        {avatars.slice(0, 3).map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`user-${i}`}
            className="w-9 h-9 rounded-full border-2 border-white object-cover"
            style={{ marginLeft: i === 0 ? 0 : -10, zIndex: 3 - i }}
          />
        ))}
        <div
          className="w-9 h-9 rounded-full bg-[#1a7a4a] border-2 border-white flex items-center justify-center text-white text-xs font-bold"
          style={{ marginLeft: -10, zIndex: 0 }}
        >
          +2
        </div>
      </div>
    </div>
  );
}
