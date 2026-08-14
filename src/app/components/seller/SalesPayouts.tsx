import { Clock, Percent, TrendingUp, Wallet } from "lucide-react";
import {
  Panel,
  PanelHeading,
  StatTile,
  SubHeading,
  tdClass,
  thClass,
} from "./SellerUI";

const MONTHLY = [
  { month: "Mar", value: 148000 },
  { month: "Apr", value: 172000 },
  { month: "May", value: 165000 },
  { month: "Jun", value: 209000 },
  { month: "Jul", value: 244000 },
  { month: "Aug", value: 286400 },
];

const PAYOUTS = [
  { id: "PAY-2026-041", period: "16 – 31 Jul 2026", gross: "₹1,24,800", commission: "₹18,720", net: "₹1,06,080", status: "Paid", date: "05 Aug 2026" },
  { id: "PAY-2026-040", period: "01 – 15 Jul 2026", gross: "₹1,19,200", commission: "₹17,880", net: "₹1,01,320", status: "Paid", date: "20 Jul 2026" },
  { id: "PAY-2026-042", period: "01 – 15 Aug 2026", gross: "₹1,42,400", commission: "₹21,360", net: "₹1,21,040", status: "Processing", date: "20 Aug 2026" },
];

/**
 * Requirement 7 — Total sales, revenue, pending payments and commission fees.
 */
export function SalesPayouts() {
  const peak = Math.max(...MONTHLY.map((entry) => entry.value));

  return (
    <div className="space-y-8">
      <Panel>
        <PanelHeading
          step="Section 07"
          title="Sales &"
          accent="payouts"
          description="Your earnings across the RARE marketplace, settled twice a month."
        />

        {/* Headline numbers */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatTile
            tone="cream"
            label="Total Sales"
            value="₹12.2L"
            sub="1,486 orders lifetime"
            icon={TrendingUp}
          />
          <StatTile
            tone="cream"
            label="Revenue (Aug)"
            value="₹2,86,400"
            sub="+17% vs July"
            icon={Wallet}
          />
          <StatTile
            tone="cream"
            label="Pending Payments"
            value="₹1,21,040"
            sub="Settles 20 Aug 2026"
            icon={Clock}
          />
          <StatTile
            tone="cream"
            label="Commission Fees"
            value="₹42,960"
            sub="15% standard rate"
            icon={Percent}
          />
        </div>

        {/* Revenue trend */}
        <div className="mt-10 pt-10 border-t border-dark/5">
          <SubHeading>Revenue — Last 6 Months</SubHeading>
          <div className="flex items-end gap-3 sm:gap-6 h-48">
            {MONTHLY.map((entry, index) => (
              <div
                key={entry.month}
                className="flex-1 flex flex-col items-center gap-3 h-full justify-end"
              >
                <span className="text-[10px] text-mauve/70">
                  ₹{Math.round(entry.value / 1000)}k
                </span>
                <div
                  className={`w-full transition-all duration-500 ${
                    index === MONTHLY.length - 1 ? "bg-rose" : "bg-rose/25"
                  }`}
                  style={{ height: `${(entry.value / peak) * 100}%` }}
                />
                <span className="text-[9px] uppercase tracking-[2px] text-gold">
                  {entry.month}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Panel>

      {/* Settlements */}
      <Panel>
        <SubHeading>Settlement History</SubHeading>
        <p className="text-[11px] text-mauve/60 leading-relaxed mb-8 max-w-2xl">
          Payouts are released on the 5th and 20th of each month for orders
          delivered and past their return window.
        </p>

        <div className="overflow-x-auto -mx-8 md:-mx-12 px-8 md:px-12">
          <table className="w-full min-w-[720px] border-collapse">
            <thead>
              <tr className="border-b border-dark/10">
                <th className={thClass}>Payout ID</th>
                <th className={thClass}>Period</th>
                <th className={thClass}>Gross Sales</th>
                <th className={thClass}>Commission</th>
                <th className={thClass}>Net Payout</th>
                <th className={thClass}>Status</th>
                <th className={thClass}>Date</th>
              </tr>
            </thead>
            <tbody>
              {PAYOUTS.map((payout) => (
                <tr
                  key={payout.id}
                  className="border-b border-dark/5 hover:bg-cream/60 transition-colors"
                >
                  <td className={`${tdClass} text-dark`}>{payout.id}</td>
                  <td className={tdClass}>{payout.period}</td>
                  <td className={tdClass}>{payout.gross}</td>
                  <td className={`${tdClass} text-terra`}>-{payout.commission}</td>
                  <td className={`${tdClass} text-dark`}>{payout.net}</td>
                  <td className={tdClass}>
                    <span
                      className={`inline-block border px-3 py-1 text-[9px] uppercase tracking-[2px] whitespace-nowrap ${
                        payout.status === "Paid"
                          ? "bg-rose/12 text-terra border-rose/25"
                          : "bg-gold/15 text-terra border-gold/35"
                      }`}
                    >
                      {payout.status}
                    </span>
                  </td>
                  <td className={`${tdClass} text-[11px] text-mauve/60`}>
                    {payout.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Fee breakdown */}
        <div className="mt-10 pt-10 border-t border-dark/5 grid sm:grid-cols-3 gap-6">
          {[
            { label: "Marketplace Commission", value: "15%", note: "On selling price, per unit sold." },
            { label: "Payment Gateway", value: "2%", note: "Deducted at settlement." },
            { label: "Shipping (RARE Logistics)", value: "At actuals", note: "Only when we fulfil the order." },
          ].map((fee) => (
            <div key={fee.label} className="bg-cream border border-rose/10 p-6">
              <p className="text-[9px] uppercase tracking-[3px] text-gold mb-3">
                {fee.label}
              </p>
              <p className="font-playfair text-2xl text-dark mb-2">{fee.value}</p>
              <p className="text-[11px] text-mauve/60 leading-relaxed">
                {fee.note}
              </p>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
