"use client";
import { ArrowUpRight } from "lucide-react";

const payments = [
  {
    name: "Dribbble Design",
    change: "+18.67%",
    date: "16 Jun 2025",
    time: "10: 30 PM",
    status: "Successful",
    amount: "89, 345. 23 USD",
    color: "#ea4c89",
    initial: "D",
  },
  {
    name: "Google Pay",
    change: "+9.34%",
    date: "15 Jun 2025",
    time: "11: 45 PM",
    status: "Successful",
    amount: "12, 345. 89 USD",
    color: "#4285F4",
    initial: "G",
  },
  {
    name: "Amazon Shopping",
    change: "+12.23%",
    date: "14 Jun 2025",
    time: "10: 15 PM",
    status: "Successful",
    amount: "32, 123. 67 USD",
    color: "#ff9900",
    initial: "A",
  },
];

export default function PaymentHistory() {
  return (
    <div className="bg-white rounded-2xl p-2.5 shadow-sm">
      <div className="flex items-start justify-between mb-1.5">
        <div>
          <p className="font-semibold text-gray-800 text-sm">Payment History</p>
          <p className="text-xs text-gray-400 mt-0.5">Recent payments history</p>
        </div>
        <button className="text-gray-400 hover:text-gray-600">
          <ArrowUpRight size={16} />
        </button>
      </div>

      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-100">
            <th className="text-left pb-1.5 text-xs font-medium text-gray-400 w-1/3">Name</th>
            <th className="text-left pb-1.5 text-xs font-medium text-gray-400">Date</th>
            <th className="text-left pb-1.5 text-xs font-medium text-gray-400">Time</th>
            <th className="text-left pb-1.5 text-xs font-medium text-gray-400">Status</th>
            <th className="text-left pb-1.5 text-xs font-medium text-gray-400">Amount</th>
          </tr>
        </thead>
        <tbody>
          {payments.map((p, i) => (
            <tr key={i} className="border-b border-gray-50 last:border-0">
              <td className="py-1">
                <div className="flex items-center gap-2">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-white font-bold text-xs shrink-0"
                    style={{ backgroundColor: p.color }}
                  >
                    {p.initial}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-800">{p.name}</p>
                    <p className="text-xs text-[#1a7a4a] font-medium">{p.change}</p>
                  </div>
                </div>
              </td>
              <td className="py-1 text-xs text-gray-600">{p.date}</td>
              <td className="py-1 text-xs text-gray-600">{p.time}</td>
              <td className="py-1">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1a7a4a] shrink-0" />
                  <span className="text-xs text-gray-700">{p.status}</span>
                </div>
              </td>
              <td className="py-1 text-xs font-semibold text-gray-800">{p.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
