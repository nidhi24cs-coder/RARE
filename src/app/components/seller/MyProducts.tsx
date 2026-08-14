import { useMemo, useState } from "react";
import { Search, Truck } from "lucide-react";
import {
  Panel,
  PanelHeading,
  StatusPill,
  SubHeading,
  tdClass,
  thClass,
} from "./SellerUI";
import type { SellerStatus } from "./SellerUI";

type Product = {
  sku: string;
  name: string;
  category: string;
  price: string;
  stock: number;
  status: SellerStatus;
};

const PRODUCTS: Product[] = [
  { sku: "AARA-SER-001", name: "Rose Quartz Hydrating Serum", category: "Serum", price: "₹1,990", stock: 84, status: "Approved" },
  { sku: "AARA-CLN-004", name: "Gentle Oat Cleansing Milk", category: "Cleanser", price: "₹1,150", stock: 12, status: "Approved" },
  { sku: "AARA-OIL-002", name: "Midnight Restorative Face Oil", category: "Face Oil", price: "₹2,450", stock: 0, status: "Out of Stock" },
  { sku: "AARA-MSK-007", name: "Kaolin Clarifying Mask", category: "Mask", price: "₹1,320", stock: 46, status: "Pending" },
  { sku: "AARA-SUN-001", name: "Daily Mineral Sunscreen SPF 50", category: "Sunscreen", price: "₹1,680", stock: 23, status: "Pending" },
  { sku: "AARA-TON-003", name: "Rose Water Balancing Mist", category: "Toner & Mist", price: "₹890", stock: 0, status: "Out of Stock" },
  { sku: "AARA-BDY-009", name: "Shea & Vetiver Body Butter", category: "Body Care", price: "₹1,420", stock: 61, status: "Approved" },
  { sku: "AARA-SER-005", name: "Retinal 0.1% Night Concentrate", category: "Serum", price: "₹3,200", stock: 18, status: "Cancelled" },
];

const DELIVERIES = [
  { order: "RARE-8842", product: "Rose Quartz Hydrating Serum", qty: 2, placed: "12 Aug 2026", ship: "15 Aug 2026", city: "Bengaluru" },
  { order: "RARE-8839", product: "Shea & Vetiver Body Butter", qty: 1, placed: "12 Aug 2026", ship: "15 Aug 2026", city: "Pune" },
  { order: "RARE-8831", product: "Gentle Oat Cleansing Milk", qty: 3, placed: "11 Aug 2026", ship: "14 Aug 2026", city: "Delhi" },
  { order: "RARE-8824", product: "Daily Mineral Sunscreen SPF 50", qty: 1, placed: "10 Aug 2026", ship: "13 Aug 2026", city: "Chennai" },
];

const FILTERS = ["All Products", "Pending", "Approved", "Cancelled", "Out of Stock"] as const;
type Filter = (typeof FILTERS)[number];

/**
 * Requirement 6 — Admin panel.
 * Products by state (pending, approved, cancelled, out of stock) plus the
 * queue of orders still awaiting dispatch.
 */
export function MyProducts() {
  const [filter, setFilter] = useState<Filter>("All Products");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const base: Record<Filter, number> = {
      "All Products": PRODUCTS.length,
      Pending: 0,
      Approved: 0,
      Cancelled: 0,
      "Out of Stock": 0,
    };
    for (const product of PRODUCTS) {
      if (product.status in base) base[product.status as Filter] += 1;
    }
    return base;
  }, []);

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesFilter =
        filter === "All Products" || product.status === filter;
      const matchesQuery =
        !term ||
        product.name.toLowerCase().includes(term) ||
        product.sku.toLowerCase().includes(term);
      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  return (
    <div className="space-y-8">
      <Panel>
        <PanelHeading
          step="Section 06"
          title="Manage your"
          accent="products"
          description="Every listing and its current state in the RARE catalogue."
        />

        {/* Filters + search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`px-5 py-2 text-[10px] uppercase tracking-[2px] transition-colors ${
                  filter === item
                    ? "bg-dark text-cream"
                    : "bg-cream text-dark hover:text-rose"
                }`}
              >
                {item}
                <span
                  className={filter === item ? "text-gold ml-2" : "text-rose ml-2"}
                >
                  {counts[item]}
                </span>
              </button>
            ))}
          </div>

          <div className="relative lg:w-72 shrink-0">
            <Search
              size={14}
              strokeWidth={1.3}
              className="text-rose absolute left-3 top-1/2 -translate-y-1/2"
            />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search name or SKU"
              className="w-full bg-cream border border-rose/10 py-3 pl-9 pr-3 text-sm text-mauve outline-none focus:border-rose transition-colors placeholder:text-mauve/35"
            />
          </div>
        </div>

        {/* Catalogue table */}
        <div className="overflow-x-auto -mx-8 md:-mx-12 px-8 md:px-12">
          <table className="w-full min-w-[720px] border-collapse">
            <thead>
              <tr className="border-b border-dark/10">
                <th className={thClass}>Product</th>
                <th className={thClass}>SKU</th>
                <th className={thClass}>Category</th>
                <th className={thClass}>Price</th>
                <th className={thClass}>Stock</th>
                <th className={thClass}>Status</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((product) => (
                <tr
                  key={product.sku}
                  className="border-b border-dark/5 hover:bg-cream/60 transition-colors"
                >
                  <td className={`${tdClass} text-dark`}>{product.name}</td>
                  <td className={`${tdClass} text-[11px] text-mauve/60`}>
                    {product.sku}
                  </td>
                  <td className={tdClass}>{product.category}</td>
                  <td className={tdClass}>{product.price}</td>
                  <td className={tdClass}>
                    <span className={product.stock === 0 ? "text-terra" : ""}>
                      {product.stock}
                    </span>
                  </td>
                  <td className={tdClass}>
                    <StatusPill status={product.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {visible.length === 0 && (
            <p className="text-sm text-mauve/60 py-12 text-center">
              No products match this filter.
            </p>
          )}
        </div>
      </Panel>

      {/* Pending deliveries */}
      <Panel>
        <div className="flex items-center gap-3 mb-2">
          <Truck size={16} strokeWidth={1.3} className="text-rose" />
          <SubHeading>Pending Product Delivery</SubHeading>
        </div>
        <p className="text-[11px] text-mauve/60 leading-relaxed mb-8 max-w-2xl">
          Orders confirmed and awaiting dispatch. Ship before the date shown to
          keep your fulfilment rating.
        </p>

        <div className="overflow-x-auto -mx-8 md:-mx-12 px-8 md:px-12">
          <table className="w-full min-w-[720px] border-collapse">
            <thead>
              <tr className="border-b border-dark/10">
                <th className={thClass}>Order</th>
                <th className={thClass}>Product</th>
                <th className={thClass}>Qty</th>
                <th className={thClass}>Placed</th>
                <th className={thClass}>Ship By</th>
                <th className={thClass}>Destination</th>
                <th className={thClass} />
              </tr>
            </thead>
            <tbody>
              {DELIVERIES.map((delivery) => (
                <tr
                  key={delivery.order}
                  className="border-b border-dark/5 hover:bg-cream/60 transition-colors"
                >
                  <td className={`${tdClass} text-dark`}>{delivery.order}</td>
                  <td className={tdClass}>{delivery.product}</td>
                  <td className={tdClass}>{delivery.qty}</td>
                  <td className={`${tdClass} text-[11px] text-mauve/60`}>
                    {delivery.placed}
                  </td>
                  <td className={`${tdClass} text-terra`}>{delivery.ship}</td>
                  <td className={tdClass}>{delivery.city}</td>
                  <td className={tdClass}>
                    <button
                      type="button"
                      className="text-[10px] uppercase tracking-[2px] text-rose hover:text-terra transition-colors whitespace-nowrap"
                    >
                      Mark shipped
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
