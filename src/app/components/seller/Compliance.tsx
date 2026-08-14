import {
  Field,
  FormActions,
  Panel,
  PanelHeading,
  SelectInput,
  SubHeading,
  TextArea,
  TextInput,
  UploadBox,
} from "./SellerUI";

/**
 * Requirement 4 — Product compliance.
 * Manufacturing details, batch number and certifications.
 */
export function Compliance() {
  return (
    <Panel>
      <PanelHeading
        step="Section 04"
        title="Product"
        accent="compliance"
        description="Legal Metrology and cosmetic rules require manufacturing and batch disclosure on every listing. These fields print on the customer invoice."
      />

      <form className="space-y-10" onSubmit={(event) => event.preventDefault()}>
        {/* ---- Manufacturing ---- */}
        <section>
          <SubHeading>Manufacturing Details</SubHeading>
          <div className="grid md:grid-cols-2 gap-6">
            <Field label="Manufactured By" required>
              <TextInput placeholder="Manufacturing unit name" />
            </Field>
            <Field label="Marketed By" required>
              <TextInput placeholder="Your registered entity" />
            </Field>
            <Field
              label="Manufacturer Address"
              required
              className="md:col-span-2"
            >
              <TextArea rows={3} placeholder="Full address with PIN code" />
            </Field>
            <Field label="Country of Origin" required>
              <TextInput defaultValue="India" />
            </Field>
            <Field label="Manufacturing Licence No." required>
              <TextInput placeholder="Cosmetic manufacturing licence" />
            </Field>
          </div>
        </section>

        {/* ---- Batch ---- */}
        <section>
          <SubHeading>Batch Information</SubHeading>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Field label="Batch Number" required>
              <TextInput placeholder="BATCH-2026-014" />
            </Field>
            <Field label="Manufacturing Date" required>
              <TextInput type="date" />
            </Field>
            <Field label="Expiry / Best Before" required>
              <TextInput type="date" />
            </Field>
            <Field label="Batch Size" hint="Units produced.">
              <TextInput type="number" min={0} placeholder="500" />
            </Field>
          </div>
          <Field
            label="Storage Instructions"
            className="mt-6"
            hint="Printed on the pack and shown on the product page."
          >
            <TextInput placeholder="Store in a cool, dry place away from direct sunlight." />
          </Field>
        </section>

        {/* ---- Certifications ---- */}
        <section>
          <SubHeading>Certifications</SubHeading>
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <Field label="Certification Type">
              <SelectInput defaultValue="">
                <option value="" disabled>
                  Select certification
                </option>
                <option>CDSCO Cosmetic Registration</option>
                <option>ISO 22716 (GMP Cosmetics)</option>
                <option>Ayush Licence</option>
                <option>FSSAI</option>
                <option>Ecocert / COSMOS Organic</option>
                <option>PETA Cruelty Free</option>
              </SelectInput>
            </Field>
            <Field label="Certificate Number">
              <TextInput placeholder="Certificate reference" />
            </Field>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <UploadBox
              label="Product Certification"
              hint="CDSCO, ISO or equivalent."
            />
            <UploadBox
              label="Lab Test Report"
              hint="Stability, microbial or dermatological report."
            />
            <UploadBox
              label="Product Label Artwork"
              hint="Front and back of the pack."
              multiple
            />
          </div>
        </section>

        {/* ---- Declaration ---- */}
        <section>
          <div className="bg-cream border border-rose/10 p-6 md:p-8 space-y-4">
            <p className="text-[10px] uppercase tracking-[3px] text-dark">
              Declaration
            </p>
            {[
              "The product complies with the Drugs & Cosmetics Act and Legal Metrology (Packaged Commodities) Rules.",
              "All ingredients declared are accurate and the product has not been tested on animals.",
              "I will withdraw the listing immediately if any certification lapses or is revoked.",
            ].map((line) => (
              <label key={line} className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  className="accent-[#C9897A] w-3.5 h-3.5 mt-1 shrink-0"
                />
                <span className="text-[11px] text-mauve leading-relaxed">
                  {line}
                </span>
              </label>
            ))}
          </div>
        </section>

        <FormActions
          submitLabel="Save Compliance"
          note="Incomplete compliance keeps a product in Pending and blocks it from going live."
        />
      </form>
    </Panel>
  );
}
