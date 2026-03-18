"use client";
import {
  LayoutGrid, BarChart2, Wallet, MessageSquare,
  CreditCard, Mail, RefreshCw, Settings, LogOut,
} from "lucide-react";

const group1 = [
  { icon: LayoutGrid, active: true },
  { icon: BarChart2 },
  { icon: Wallet },
  { icon: MessageSquare },
];

const group2 = [
  { icon: CreditCard },
  { icon: Mail },
  { icon: RefreshCw },
];

const group3 = [
  { icon: Settings },
  { icon: LogOut },
];

function IconBtn({ icon: Icon, active }: { icon: React.ElementType; active?: boolean }) {
  return (
    <button
      className={`w-9 h-9 flex items-center justify-center rounded-xl transition-colors ${
        active
          ? "bg-[#1a7a4a] text-white shadow-md"
          : "text-gray-400 hover:text-[#1a7a4a] hover:bg-green-50"
      }`}
    >
      <Icon size={17} />
    </button>
  );
}

function Group({ items }: { items: { icon: React.ElementType; active?: boolean }[] }) {
  return (
    <div className="bg-white rounded-3xl py-3 px-2 flex flex-col items-center gap-2 shadow-sm">
      {items.map(({ icon, active }, i) => (
        <IconBtn key={i} icon={icon} active={active} />
      ))}
    </div>
  );
}

export default function Sidebar() {
  return (
    <aside className="flex flex-col items-center gap-3 w-14 shrink-0">
      <Group items={group1} />
      <Group items={group2} />
      <div className="flex-1" />
      <Group items={group3} />
    </aside>
  );
}
