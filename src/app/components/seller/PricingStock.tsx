import { useMemo, useState } from "react";
import { Plus, X } from "lucide-react";
import {
  Field,
  FormActions,
  Panel,
  PanelHeading,
  PriceInput,
  SelectInput,
  SubHeading,
  TextInput,
} from "./SellerUI";

type Tier = { id: number; minQty: string; discount: string };

const COMMISSION_RATE = 0.15;

/**
 * Requirement 3 — Pricing.
 * MRP, selling price, available stock, quantity per purchase and the
 * volume-based extra discount ladder. The summary recomputes live so a
 * seller can see the payout before saving.
 */
export function PricingStock() {
  const [mrp, setMrp] = useState("");
  const [price, setPrice] = useState("");
  const [tiers, setTiers] = useState<Tier[]>([
    { id: 1, minQty: "3", discount: "5" },
  ]);

  const summary = useMemo(() => {
    const mrpValue = Number(mrp) || 0;
    const priceValue = Number(price) || 0;
    const discount =
      mrpValue > 0 && priceValue > 0
        ? Math.max(0, ((mrpValue - priceValue) / mrpValue) * 100)
        : 0;
    const commission = priceValue * COMMISSION_RATE;

    return {
      discount,
      commission,
      payout: Math.max(0, priceValue - commission),
      invalid: priceValue > 0 && mrpValue > 0 && priceValue > mrpValue,
    };
  }, [mrp, price]);

  const addTier = () =>
    setTiers((current) => [
      ...current,
      { id: Date.now(), minQty: "", discount: "" },
    ]);

  const updateTier = (id: number, key: keyof Omit<Tier, "id">, value: string) =>
    setTiers((current) =>
      current.map((tier) => (tier.id === id ? { ...tier, [key]: value } : tier)),
    );

  const removeTier = (id: number) =>
    setTiers((current) => current.filter((tier) => tier.id !== id));

  const money = (value: number) =>
    `₹${value.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

  return (
    <Panel>
      <PanelHeading
        step="Section 03"
        title="Pricing &"
        accent="stock"
        description="Set your price, keep stock accurate, and reward larger baskets with volume discounts."
      />

      <form className="space-y-10" onSubmit={(event) => event.preventDefault()}>
        {/* ---- Price ---- */}
        <section>
          <SubHeading>Price</SubHeading>
          <div className="grid md:grid-cols-3 gap-6">
            <Field label="MRP" required hint="Inclusive of all taxes.">
              <PriceInput
                value={mrp}
                onChange={(event) => setMrp(event.target.value)}
                placeholder="2400"
              />
            </Field>
            <Field label="Selling Price" required hint="Price the customer pays.">
              <PriceInput
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                placeholder="1990"
              />
            </Field>
            <Field label="GST Slab" required>
              <SelectInput defaultValue="18">
                <option value="0">0%</option>
                <option value="5">5%</option>
                <option value="12">12%</option>
                <option value="18">18%</option>
                <option value="28">28%</option>
              </SelectInput>
            </Field>
          </div>

          {summary.invalid && (
            <p className="text-[11px] text-terra mt-4">
              Selling price cannot be higher than MRP.
            </p>
          )}

          {/* Live payout summary */}
          <div className="grid sm:grid-cols-3 gap-px bg-rose/10 border border-rose/10 mt-6">
            <div className="bg-cream p-5">
              <p className="text-[9px] uppercase tracking-[3px] text-gold mb-2">
                Customer Discount
              </p>
              <p className="font-playfair text-2xl text-dark">
                {summary.discount.toFixed(0)}%
              </p>
            </div>
            <div className="bg-cream p-5">
              <p className="text-[9px] uppercase tracking-[3px] text-gold mb-2">
                RARE Commission
              </p>
              <p className="font-playfair text-2xl text-dark">
                {money(summary.commission)}
              </p>
            </div>
            <div className="bg-cream p-5">
              <p className="text-[9px] uppercase tracking-[3px] text-gold mb-2">
                Your Payout
              </p>
              <p className="font-playfair text-2xl text-dark">
                {money(summary.payout)}
              </p>
            </div>
          </div>
          <p className="text-[11px] text-mauve/60 mt-3">
            Commission shown at the standard {COMMISSION_RATE * 100}% rate,
            calculated on selling price before GST settlement.
          </p>
        </section>

        {/* ---- Stock ---- */}
        <section>
          <SubHeading>Stock &amp; Order Quantity</SubHeading>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Field label="Available Stock" required>
              <TextInput type="number" min={0} placeholder="120" />
            </Field>
            <Field
              label="Low Stock Alert"
              hint="Notify me at this level."
            >
              <TextInput type="number" min={0} placeholder="10" />
            </Field>
            <Field label="Min Order Qty">
              <TextInput type="number" min={1} placeholder="1" />
            </Field>
            <Field label="Max Order Qty" hint="Per customer, per order.">
              <TextInput type="number" min={1} placeholder="5" />
            </Field>
          </div>
        </section>

        {/* ---- Volume discounts ---- */}
        <section>
          <SubHeading>Extra Discount on Bulk Purchase</SubHeading>
          <p className="text-[11px] text-mauve/60 leading-relaxed mb-5 max-w-2xl">
            Offer an additional discount when a customer buys more units of this
            product. Applied on top of the selling price.
          </p>

          <div className="space-y-4">
            {tiers.map((tier) => (
              <div
                key={tier.id}
                className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-4 items-end bg-cream border border-rose/10 p-4"
              >
                <Field label="Minimum Quantity">
                  <TextInput
                    type="number"
                    min={2}
                    value={tier.minQty}
                    onChange={(event) =>
                      updateTier(tier.id, "minQty", event.target.value)
                    }
                    placeholder="3"
                  />
                </Field>
                <Field label="Extra Discount (%)">
                  <TextInput
                    type="number"
                    min={0}
                    max={100}
                    value={tier.discount}
                    onChange={(event) =>
                      updateTier(tier.id, "discount", event.target.value)
                    }
                    placeholder="5"
                  />
                </Field>
                <button
                  type="button"
                  onClick={() => removeTier(tier.id)}
                  aria-label="Remove discount tier"
                  className="text-rose hover:text-terra transition-colors p-3 justify-self-start sm:justify-self-auto"
                >
                  <X size={14} strokeWidth={1.3} />
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={addTier}
            className="mt-4 inline-flex items-center gap-2 text-[10px] uppercase tracking-[3px] text-rose hover:text-terra transition-colors"
          >
            <Plus size={13} strokeWidth={1.5} />
            Add tier
          </button>
        </section>

        <FormActions note="Price changes go live immediately. Stock updates sync with open orders." />
      </form>
    </Panel>
  );
}
