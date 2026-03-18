"use client";
import { Search, Bell, ChevronDown } from "lucide-react";

const navLinks = ["Dashboard", "Reports", "Documents", "History", "Contacts"];

export default function Navbar() {
  return (
    <nav className="w-full bg-white flex items-center justify-between px-6 h-14 shrink-0 shadow-sm z-10 rounded-2xl">
      {/* Logo */}
      <div className="flex items-center gap-2 w-40">
        <div className="w-8 h-8 bg-[#1a7a4a] rounded-full flex items-center justify-center shrink-0">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
              stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <span className="font-bold text-base text-gray-900 tracking-tight">Quixotic</span>
      </div>

      {/* Nav Links — pill container */}
      <div className="flex items-center bg-gray-100 rounded-full px-2 py-1.5 gap-1">
        {navLinks.map((link) => (
          <a
            key={link}
            href="#"
            className={`text-sm font-medium px-4 py-1.5 rounded-full transition-colors ${
              link === "Dashboard"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            {link}
          </a>
        ))}
      </div>

      {/* Right Icons */}
      <div className="flex items-center gap-3 w-40 justify-end">
        <button className="text-gray-400 hover:text-gray-700 transition-colors">
          <Search size={18} />
        </button>
        <button className="text-gray-400 hover:text-gray-700 transition-colors relative">
          <Bell size={18} />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-[#1a7a4a] rounded-full border border-white" />
        </button>
        <div className="flex items-center gap-1 cursor-pointer">
          <img
            src="https://i.pravatar.cc/40?img=12"
            alt="avatar"
            className="w-8 h-8 rounded-full object-cover border-2 border-gray-100"
          />
          <ChevronDown size={14} className="text-gray-400" />
        </div>
      </div>
    </nav>
  );
}
