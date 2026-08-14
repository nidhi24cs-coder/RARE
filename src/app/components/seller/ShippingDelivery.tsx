import { useState } from "react";
import {
  Field,
  FormActions,
  Panel,
  PanelHeading,
  PriceInput,
  SelectInput,
  SubHeading,
  TextArea,
  TextInput,
} from "./SellerUI";

const ZONES = [
  { name: "Local (same city)", eta: "1–2 days" },
  { name: "Regional (same state)", eta: "2–4 days" },
  { name: "National", eta: "4–7 days" },
  { name: "International", eta: "10–15 days" },
];

/**
 * Requirement 5 — Shipping & delivery.
 * Pickup address, delivery locations, shipping charges, estimate
 * and delivery time.
 */
export function ShippingDelivery() {
  const [mode, setMode] = useState<"rare" | "self">("rare");

  return (
    <Panel>
      <PanelHeading
        step="Section 05"
        title="Shipping &"
        accent="delivery"
        description="Where we collect from, where you deliver, and what a customer pays to receive it."
      />

      <form className="space-y-10" onSubmit={(event) => event.preventDefault()}>
        {/* ---- Fulfilment mode ---- */}
        <section>
          <SubHeading>Fulfilment Method</SubHeading>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                id: "rare" as const,
                title: "RARE Logistics",
                copy: "We arrange pickup and delivery through our courier partners. Rates are calculated automatically by weight and zone.",
              },
              {
                id: "self" as const,
                title: "Self Ship",
                copy: "You dispatch with your own courier and share the tracking number against each order.",
              },
            ].map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setMode(option.id)}
                className={`text-left p-6 border transition-colors ${
                  mode === option.id
                    ? "bg-dark border-dark"
                    : "bg-cream border-rose/10 hover:border-rose/30"
                }`}
              >
                <p
                  className={`text-[10px] uppercase tracking-[3px] mb-3 ${
                    mode === option.id ? "text-gold" : "text-dark"
                  }`}
                >
                  {option.title}
                </p>
                <p
                  className={`text-[11px] leading-relaxed ${
                    mode === option.id ? "text-cream/70" : "text-mauve/70"
                  }`}
                >
                  {option.copy}
                </p>
              </button>
            ))}
          </div>
        </section>

        {/* ---- Pickup ---- */}
        <section>
          <SubHeading>Pickup Address</SubHeading>
          <div className="grid md:grid-cols-2 gap-6">
            <Field label="Warehouse / Pickup Name" required>
              <TextInput placeholder="e.g. Andheri Warehouse" />
            </Field>
            <Field label="Contact Number" required>
              <TextInput type="tel" placeholder="+91 00000 00000" />
            </Field>
            <Field label="Address" required className="md:col-span-2">
              <TextArea rows={3} placeholder="Building, street, area" />
            </Field>
            <Field label="City" required>
              <TextInput placeholder="Mumbai" />
            </Field>
            <Field label="State" required>
              <TextInput placeholder="Maharashtra" />
            </Field>
            <Field label="PIN Code" required>
              <TextInput placeholder="400053" />
            </Field>
            <Field label="Pickup Window" hint="When couriers can collect.">
              <SelectInput defaultValue="">
                <option value="" disabled>
                  Select window
                </option>
                <option>10:00 – 14:00</option>
                <option>14:00 – 18:00</option>
                <option>Any time (10:00 – 18:00)</option>
              </SelectInput>
            </Field>
          </div>
        </section>

        {/* ---- Delivery zones ---- */}
        <section>
          <SubHeading>Delivery Locations</SubHeading>
          <p className="text-[11px] text-mauve/60 leading-relaxed mb-5 max-w-2xl">
            Select the zones you serve and the delivery time customers will see
            on the product page.
          </p>

          <div className="space-y-3">
            {ZONES.map((zone) => (
              <div
                key={zone.name}
                className="grid grid-cols-1 sm:grid-cols-[1.5fr_1fr_1fr] gap-4 items-center bg-cream border border-rose/10 p-4"
              >
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked={zone.name !== "International"}
                    className="accent-[#C9897A] w-3.5 h-3.5"
                  />
                  <span className="text-sm text-mauve">{zone.name}</span>
                </label>

                <div className="flex items-center gap-3">
                  <span className="text-[9px] uppercase tracking-[2px] text-gold shrink-0">
                    Charge
                  </span>
                  <PriceInput placeholder="60" />
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[9px] uppercase tracking-[2px] text-gold shrink-0">
                    Delivery
                  </span>
                  <TextInput defaultValue={zone.eta} />
                </div>
              </div>
            ))}
          </div>

          <Field
            label="Excluded PIN Codes"
            className="mt-6"
            hint="Comma separated. Orders from these codes will be blocked at checkout."
          >
            <TextInput placeholder="190001, 796001" />
          </Field>
        </section>

        {/* ---- Charges ---- */}
        <section>
          <SubHeading>Charges &amp; Estimates</SubHeading>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Field
              label="Free Shipping Above"
              hint="Leave blank to always charge."
            >
              <PriceInput placeholder="1500" />
            </Field>
            <Field label="Package Weight (g)" required>
              <TextInput type="number" min={0} placeholder="250" />
            </Field>
            <Field label="Dispatch Time" hint="Order to handover.">
              <SelectInput defaultValue="1">
                <option value="1">Same day</option>
                <option value="2">1–2 days</option>
                <option value="3">3–5 days</option>
              </SelectInput>
            </Field>
            <Field label="Return Window">
              <SelectInput defaultValue="7">
                <option value="0">No returns</option>
                <option value="7">7 days</option>
                <option value="14">14 days</option>
                <option value="30">30 days</option>
              </SelectInput>
            </Field>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mt-6">
            <label className="flex items-center gap-3 bg-cream border border-rose/10 px-4 py-3 cursor-pointer hover:border-rose/30 transition-colors">
              <input type="checkbox" className="accent-[#C9897A] w-3.5 h-3.5" />
              <span className="text-[11px] text-mauve">
                Accept Cash on Delivery
              </span>
            </label>
            <label className="flex items-center gap-3 bg-cream border border-rose/10 px-4 py-3 cursor-pointer hover:border-rose/30 transition-colors">
              <input
                type="checkbox"
                defaultChecked
                className="accent-[#C9897A] w-3.5 h-3.5"
              />
              <span className="text-[11px] text-mauve">
                Offer gift wrapping (RARE packaging)
              </span>
            </label>
          </div>
        </section>

        <FormActions note="Delivery estimates shown to customers include your dispatch time plus courier transit." />
      </form>
    </Panel>
  );
}
