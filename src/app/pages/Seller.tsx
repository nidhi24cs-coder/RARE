import { useRef, useState } from "react";
import { Link } from "react-router";
import {
  BadgeCheck,
  LayoutGrid,
  PackagePlus,
  ShieldCheck,
  Store,
  Tag,
  Truck,
  Wallet,
} from "lucide-react";
import { AddProduct } from "../components/seller/AddProduct";
import { BrandInformation } from "../components/seller/BrandInformation";
import { Compliance } from "../components/seller/Compliance";
import { MyProducts } from "../components/seller/MyProducts";
import { PricingStock } from "../components/seller/PricingStock";
import { SalesPayouts } from "../components/seller/SalesPayouts";
import { ShippingDelivery } from "../components/seller/ShippingDelivery";

/* The seven sections map 1:1 to the seller requirements. */
const SECTIONS = [
  { id: "brand", label: "Brand Information", icon: Store, Component: BrandInformation },
  { id: "product", label: "Add Product", icon: PackagePlus, Component: AddProduct },
  { id: "pricing", label: "Pricing & Stock", icon: Tag, Component: PricingStock },
  { id: "compliance", label: "Compliance", icon: ShieldCheck, Component: Compliance },
  { id: "shipping", label: "Shipping & Delivery", icon: Truck, Component: ShippingDelivery },
  { id: "catalogue", label: "My Products", icon: LayoutGrid, Component: MyProducts },
  { id: "sales", label: "Sales & Payouts", icon: Wallet, Component: SalesPayouts },
] as const;

type SectionId = (typeof SECTIONS)[number]["id"];

const STEPS = [
  { number: "01", title: "Register", copy: "Share your brand, business and GST details for verification." },
  { number: "02", title: "List", copy: "Add products with ingredients, imagery and compliance details." },
  { number: "03", title: "Ship", copy: "We collect from your door, or dispatch it yourself." },
  { number: "04", title: "Get Paid", copy: "Settlements land in your account twice every month." },
];

const PROOF = [
  { value: "2,400+", label: "Curated Brands" },
  { value: "15%", label: "Flat Commission" },
  { value: "5 Days", label: "To Go Live" },
];

export function Seller() {
  const [active, setActive] = useState<SectionId>("brand");
  const consoleRef = useRef<HTMLDivElement>(null);

  const current = SECTIONS.find((section) => section.id === active) ?? SECTIONS[0];
  const ActivePanel = current.Component;

  const openSection = (id: SectionId) => {
    setActive(id);
    consoleRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="bg-cream">
      {/* ---------------------------------------------------------------- *
       * Hero
       * ---------------------------------------------------------------- */}
      <section className="pt-32 pb-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 items-center">
            <div>
              <p className="text-gold text-[9px] uppercase tracking-[5px] mb-5">
                Sell With RARE
              </p>
              <h1 className="font-playfair text-4xl sm:text-5xl text-dark leading-tight mb-6">
                Bring your brand to a<br />
                <em className="text-rose">considered</em> audience
              </h1>
              <p className="text-mauve text-sm leading-relaxed max-w-lg mb-10">
                RARE is a curated marketplace for skincare and wellness. We
                handle discovery, payments and logistics — you focus on the
                formulation. No listing fee, no monthly subscription.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  type="button"
                  onClick={() => openSection("brand")}
                  className="bg-dark text-cream py-4 px-10 text-[10px] uppercase tracking-[4px] hover:bg-terra transition-colors"
                >
                  Start Selling
                </button>
                <Link
                  to="/partner"
                  className="border border-rose/30 text-dark py-4 px-10 text-[10px] uppercase tracking-[4px] hover:border-rose hover:text-rose transition-colors text-center"
                >
                  Talk to Us
                </Link>
              </div>

              <div className="flex flex-wrap gap-10 mt-14">
                {PROOF.map((item) => (
                  <div key={item.label}>
                    <p className="font-playfair text-3xl text-dark">{item.value}</p>
                    <p className="text-[9px] uppercase tracking-[3px] text-gold mt-2">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Verification card */}
            <div className="bg-dark p-8 sm:p-10">
              <div className="flex items-center gap-3 mb-8">
                <BadgeCheck size={18} strokeWidth={1.3} className="text-gold" />
                <p className="text-gold text-[9px] uppercase tracking-[5px]">
                  What You Need
                </p>
              </div>

              <ul className="space-y-5">
                {[
                  "GST registration certificate",
                  "PAN of the registered entity",
                  "Brand authorisation or trademark",
                  "Product certifications & lab reports",
                  "A pickup address for dispatch",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-4">
                    <span className="w-1 h-1 bg-rose rounded-full mt-2 shrink-0" />
                    <span className="text-cream/70 text-sm font-light leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="text-cream/40 text-[11px] leading-relaxed mt-8 pt-8 border-t border-rose/15">
                Applications are reviewed by the RARE curation team within 3–5
                working days.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- *
       * How it works
       * ---------------------------------------------------------------- */}
      <section className="bg-linen py-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-rose text-[9px] uppercase tracking-[5px] mb-4">
              Four Steps
            </p>
            <h2 className="font-playfair text-3xl sm:text-4xl text-dark">
              How selling <em className="text-rose">works</em>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {STEPS.map((step) => (
              <div key={step.number}>
                <p className="font-playfair text-4xl text-rose/30 mb-4">
                  {step.number}
                </p>
                <h3 className="font-playfair text-xl text-dark mb-3">
                  {step.title}
                </h3>
                <p className="text-mauve text-sm leading-relaxed">{step.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- *
       * Seller console
       * ---------------------------------------------------------------- */}
      <section ref={consoleRef} className="py-20 px-6 sm:px-8 scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-gold text-[9px] uppercase tracking-[5px] mb-4">
              Seller Console
            </p>
            <h2 className="font-playfair text-3xl sm:text-4xl text-dark mb-8">
              Your <em className="text-rose">storefront</em>, end to end
            </h2>

            {/* Onboarding progress */}
            <div className="bg-linen p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <p className="text-[10px] uppercase tracking-[3px] text-dark">
                  Account Setup
                </p>
                <p className="text-[11px] text-mauve/70">
                  3 of 7 sections complete
                </p>
              </div>
              <div className="h-[3px] bg-cream w-full">
                <div className="h-full bg-rose w-[43%] transition-all duration-500" />
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-[260px_1fr] gap-8">
            {/* Sidebar */}
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <nav className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
                {SECTIONS.map((section) => {
                  const isActive = section.id === active;
                  return (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => openSection(section.id)}
                      className={`flex items-center gap-3 px-5 py-4 text-left whitespace-nowrap transition-colors shrink-0 lg:w-full ${
                        isActive
                          ? "bg-dark text-cream"
                          : "bg-linen text-dark hover:text-rose"
                      }`}
                    >
                      <section.icon
                        size={15}
                        strokeWidth={1.3}
                        className={isActive ? "text-gold" : "text-rose"}
                      />
                      <span className="text-[10px] uppercase tracking-[2px]">
                        {section.label}
                      </span>
                    </button>
                  );
                })}
              </nav>

              <div className="hidden lg:block mt-6 p-6 border border-rose/15">
                <p className="text-[9px] uppercase tracking-[3px] text-gold mb-3">
                  Need Help?
                </p>
                <p className="text-[11px] text-mauve/70 leading-relaxed mb-4">
                  Our onboarding team can walk you through listing your first
                  product.
                </p>
                <Link
                  to="/contact"
                  className="text-[10px] uppercase tracking-[2px] text-rose hover:text-terra transition-colors"
                >
                  Contact Support
                </Link>
              </div>
            </aside>

            {/* Active panel */}
            <div>
              <ActivePanel />
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- *
       * Closing band
       * ---------------------------------------------------------------- */}
      <section className="bg-dark py-20 px-6 sm:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-gold text-[9px] uppercase tracking-[5px] mb-5">
            Join The Marketplace
          </p>
          <h2 className="font-playfair text-3xl sm:text-4xl text-cream mb-6">
            Ready to sell on <em className="text-rose">RARE</em>?
          </h2>
          <p className="text-cream/60 text-sm leading-relaxed mb-10 max-w-xl mx-auto">
            Complete your brand verification today and have your first products
            live within a week.
          </p>
          <button
            type="button"
            onClick={() => openSection("brand")}
            className="bg-cream text-dark py-4 px-12 text-[10px] uppercase tracking-[4px] hover:bg-rose hover:text-cream transition-colors"
          >
            Begin Registration
          </button>
        </div>
      </section>
    </div>
  );
}
