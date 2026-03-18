"use client";
import { Calendar, Plus, ChevronDown } from "lucide-react";

export default function Header() {
  return (
    <div className="flex items-center justify-between">
      <h1 className="text-3xl font-bold text-gray-900 leading-tight">
        Welcome Back,{" "}
        <span className="text-gray-400 font-normal">Sujon</span>
      </h1>

      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 bg-white rounded-2xl px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
          <Calendar size={15} className="text-gray-500" />
          <span>29 Jun, 2025 - 29 August, 2025</span>
          <ChevronDown size={13} className="text-gray-400" />
        </button>
        <button className="flex items-center gap-2 bg-white text-gray-900 rounded-2xl px-4 py-2.5 text-sm font-semibold hover:bg-gray-50 transition-colors shadow-sm">
          <Plus size={15} className="text-gray-700" />
          Add New Wallet
        </button>
      </div>
    </div>
  );
}
