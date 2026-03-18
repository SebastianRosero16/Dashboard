import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import PaymentGoalCard from "@/components/PaymentGoalCard";
import WeeklyRevenueCard from "@/components/WeeklyRevenueCard";
import EngagementChart from "@/components/EngagementChart";
import TotalBalanceCard from "@/components/TotalBalanceCard";
import AmountOfCredit from "@/components/CreditCard";
import PaymentHistory from "@/components/PaymentHistory";

export default function Home() {
  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#eef0ee]">
      <div className="px-4 pt-4">
        <Navbar />
      </div>

      <div className="flex flex-1 overflow-hidden px-4 pb-4 pt-3 gap-4">
        <Sidebar />

        <main className="flex-1 flex flex-col gap-4 overflow-y-auto min-w-0">
          <Header />

          {/*
            Layout grid: 3 cols × 2 rows
            Col 3 spans both rows (TotalBalance + AmountOfCredit)
            Row 1: [PaymentGoal+Weekly] [EngagementChart] [Col3 rowspan]
            Row 2: [PaymentHistory spans col1+col2]  [Col3 rowspan]
          */}
          <div
            className="grid gap-4"
            style={{
              gridTemplateColumns: "minmax(0,0.75fr) minmax(0,1.7fr) minmax(0,0.75fr)",
              gridTemplateRows: "auto auto",
            }}
          >
            {/* Row1 Col1 */}
            <div className="flex flex-col gap-3" style={{ gridColumn: 1, gridRow: 1 }}>
              <PaymentGoalCard />
              <WeeklyRevenueCard />
            </div>

            {/* Row1 Col2 */}
            <div style={{ gridColumn: 2, gridRow: 1 }} className="h-full">
              <EngagementChart />
            </div>

            {/* Col3 — spans both rows */}
            <div
              className="flex flex-col gap-3 h-full"
              style={{ gridColumn: 3, gridRow: "1 / 3" }}
            >
              <TotalBalanceCard />
              <AmountOfCredit />
            </div>

            {/* Row2 Col1+Col2 — Payment History */}
            <div style={{ gridColumn: "1 / 3", gridRow: 2 }}>
              <PaymentHistory />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
