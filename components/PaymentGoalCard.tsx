"use client";
import { ArrowUpRight } from "lucide-react";

export default function PaymentGoalCard() {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm flex flex-col gap-3 min-w-0">
      {/* Title */}
      <div className="flex items-start justify-between">
        <div>
          <p className="font-semibold text-gray-800 text-sm">Payment Goal</p>
          <p className="text-xs text-gray-400 mt-0.5">Total amount goal</p>
        </div>
        <button className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 shrink-0">
          <ArrowUpRight size={15} />
        </button>
      </div>

      {/* VISA Card — clean, no decorative elements */}
      <div className="bg-[#1a7a4a] rounded-2xl p-5 text-white w-full flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="font-extrabold text-xl tracking-widest">VISA</span>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8">
            <path d="M6 12c1.5-2 3.7-3.2 6-3.2s4.5 1.2 6 3.2" strokeLinecap="round"/>
            <path d="M9 15.5c.8-1.1 1.8-1.8 3-1.8s2.2.7 3 1.8" strokeLinecap="round"/>
            <circle cx="12" cy="18.5" r="1.2" fill="white" stroke="none"/>
          </svg>
        </div>
        <p className="text-sm text-green-200">Credit Card</p>
        <p className="text-2xl font-bold tracking-tight">$ 78,989.09</p>
        <div className="flex items-center justify-between text-sm text-green-200 mt-1">
          <span>• • • •  909090</span>
          <span>EXP 09/26</span>
        </div>
      </div>
    </div>
  );
}
