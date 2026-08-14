import { useState } from "react";
import { ImagePlus, X } from "lucide-react";
import {
  ChipInput,
  Field,
  FormActions,
  Panel,
  PanelHeading,
  SelectInput,
  SubHeading,
  TextArea,
  TextInput,
} from "./SellerUI";

const MAX_IMAGES = 6;

/**
 * Requirement 2 — Add products.
 * Complete skincare detail capture: imagery, ingredients, description,
 * benefits, usage and the attributes shoppers filter on.
 */
export function AddProduct() {
  const [images, setImages] = useState<string[]>([]);

  const handleImages = (event: React.ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(event.target.files ?? []).map((file) =>
      URL.createObjectURL(file),
    );
    setImages((current) => [...current, ...picked].slice(0, MAX_IMAGES));
    event.target.value = "";
  };

  const removeImage = (src: string) => {
    URL.revokeObjectURL(src);
    setImages((current) => current.filter((image) => image !== src));
  };

  return (
    <Panel>
      <PanelHeading
        step="Section 02"
        title="Add a"
        accent="product"
        description="Everything a customer needs to trust the formulation. Complete listings are approved faster and convert better."
      />

      <form className="space-y-10" onSubmit={(event) => event.preventDefault()}>
        {/* ---- Imagery ---- */}
        <section>
          <SubHeading>Product Imagery</SubHeading>
          <p className="text-[11px] text-mauve/60 leading-relaxed mb-5 max-w-2xl">
            Up to {MAX_IMAGES} images. Square, 1500 × 1500px or larger, on a
            clean neutral background. The first image becomes the primary
            thumbnail.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {images.map((src, index) => (
              <div
                key={src}
                className="relative aspect-square bg-cream border border-rose/10 overflow-hidden group"
              >
                <img
                  src={src}
                  alt={`Product view ${index + 1}`}
                  className="w-full h-full object-cover warm-tone-image"
                />
                {index === 0 && (
                  <span className="absolute top-0 left-0 bg-dark text-cream text-[8px] uppercase tracking-[2px] px-2 py-1">
                    Primary
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => removeImage(src)}
                  aria-label={`Remove image ${index + 1}`}
                  className="absolute top-1 right-1 bg-cream/90 text-rose hover:text-terra p-1 transition-colors"
                >
                  <X size={12} strokeWidth={1.5} />
                </button>
              </div>
            ))}

            {images.length < MAX_IMAGES && (
              <label className="aspect-square border border-dashed border-rose/30 bg-cream flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-rose transition-colors">
                <ImagePlus size={18} strokeWidth={1.3} className="text-rose" />
                <span className="text-[9px] uppercase tracking-[2px] text-mauve">
                  Add
                </span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImages}
                  className="hidden"
                />
              </label>
            )}
          </div>
        </section>

        {/* ---- Identity ---- */}
        <section>
          <SubHeading>Product Identity</SubHeading>
          <div className="grid md:grid-cols-2 gap-6">
            <Field label="Product Name" required>
              <TextInput placeholder="e.g. Rose Quartz Hydrating Serum" />
            </Field>
            <Field label="SKU Code" required hint="Your internal stock code.">
              <TextInput placeholder="AARA-SER-001" />
            </Field>
            <Field label="Category" required>
              <SelectInput defaultValue="">
                <option value="" disabled>
                  Select category
                </option>
                <option>Cleanser</option>
                <option>Serum</option>
                <option>Moisturiser</option>
                <option>Face Oil</option>
                <option>Mask</option>
                <option>Sunscreen</option>
                <option>Toner &amp; Mist</option>
                <option>Body Care</option>
              </SelectInput>
            </Field>
            <Field label="Net Quantity" required hint="Volume or weight per unit.">
              <TextInput placeholder="30 ml" />
            </Field>
            <Field label="Skin Type">
              <SelectInput defaultValue="">
                <option value="" disabled>
                  Select skin type
                </option>
                <option>All skin types</option>
                <option>Dry</option>
                <option>Oily</option>
                <option>Combination</option>
                <option>Sensitive</option>
                <option>Acne-prone</option>
              </SelectInput>
            </Field>
            <Field label="Shelf Life" hint="Months from date of manufacture.">
              <TextInput type="number" placeholder="24" />
            </Field>
          </div>
        </section>

        {/* ---- Description ---- */}
        <section>
          <SubHeading>Description</SubHeading>
          <div className="space-y-6">
            <Field
              label="Short Description"
              hint="One line shown on listing cards. Maximum 120 characters."
            >
              <TextInput
                maxLength={120}
                placeholder="A weightless serum that restores moisture and calms redness."
              />
            </Field>
            <Field label="Full Description" required>
              <TextArea
                rows={6}
                placeholder="Describe the formulation, texture, scent and the results a customer can expect."
              />
            </Field>
            <Field label="How to Use">
              <TextArea
                rows={3}
                placeholder="Apply 2–3 drops to cleansed skin morning and evening, before moisturiser."
              />
            </Field>
          </div>
        </section>

        {/* ---- Ingredients & benefits ---- */}
        <section>
          <SubHeading>Ingredients &amp; Benefits</SubHeading>
          <div className="grid md:grid-cols-2 gap-6">
            <ChipInput
              label="Key Ingredients"
              placeholder="Type an ingredient and press Enter"
              hint="Highlighted on the product page."
            />
            <ChipInput
              label="Benefits"
              placeholder="Type a benefit and press Enter"
              hint="e.g. Deeply hydrating, Reduces redness."
            />
          </div>

          <div className="mt-6 space-y-6">
            <Field
              label="Full Ingredient List (INCI)"
              required
              hint="Complete list in descending order of concentration, as printed on the pack."
            >
              <TextArea
                rows={4}
                placeholder="Aqua, Glycerin, Sodium Hyaluronate, Niacinamide…"
              />
            </Field>
            <Field label="Allergen &amp; Patch Test Advisory">
              <TextArea
                rows={2}
                placeholder="Contains essential oils. Patch test before first use."
              />
            </Field>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 mt-6">
            {["Cruelty Free", "Vegan", "Paraben Free", "Sulphate Free", "Dermatologically Tested", "Fragrance Free"].map(
              (claim) => (
                <label
                  key={claim}
                  className="flex items-center gap-3 bg-cream border border-rose/10 px-4 py-3 cursor-pointer hover:border-rose/30 transition-colors"
                >
                  <input
                    type="checkbox"
                    className="accent-[#C9897A] w-3.5 h-3.5"
                  />
                  <span className="text-[11px] text-mauve">{claim}</span>
                </label>
              ),
            )}
          </div>
        </section>

        <FormActions
          submitLabel="Submit Product"
          note="Submitted products are reviewed by the curation team before going live."
        />
      </form>
    </Panel>
  );
}
