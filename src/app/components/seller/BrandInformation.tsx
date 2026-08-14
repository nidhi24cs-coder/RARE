import { BadgeCheck } from "lucide-react";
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
 * Requirement 1 — Seller brand information.
 * Brand name, contact info, business details, address and the
 * verification block (GST + brand authorisation certificate upload).
 */
export function BrandInformation() {
  return (
    <Panel>
      <PanelHeading
        step="Section 01"
        title="Seller brand"
        accent="information"
        description="Tell us who you are. These details appear on your storefront and on every invoice raised against your orders."
      />

      <form className="space-y-10" onSubmit={(event) => event.preventDefault()}>
        {/* ---- Brand ---- */}
        <section>
          <SubHeading>Brand</SubHeading>
          <div className="grid md:grid-cols-2 gap-6">
            <Field label="Brand Name" required>
              <TextInput placeholder="e.g. Aara Botanics" />
            </Field>
            <Field label="Legal Entity Name" required>
              <TextInput placeholder="Registered company name" />
            </Field>
            <Field
              label="Brand Category"
              className="md:col-span-2"
              hint="RARE is a curated skincare and wellness marketplace."
            >
              <SelectInput defaultValue="">
                <option value="" disabled>
                  Select category
                </option>
                <option>Skincare</option>
                <option>Haircare</option>
                <option>Body &amp; Bath</option>
                <option>Wellness &amp; Supplements</option>
                <option>Aromatherapy</option>
                <option>Tools &amp; Accessories</option>
              </SelectInput>
            </Field>
            <Field label="Brand Story" className="md:col-span-2">
              <TextArea
                rows={4}
                placeholder="A short introduction to your brand — origin, philosophy and what makes your formulations distinct."
              />
            </Field>
          </div>
        </section>

        {/* ---- Contact ---- */}
        <section>
          <SubHeading>Contact Information</SubHeading>
          <div className="grid md:grid-cols-2 gap-6">
            <Field label="Contact Person" required>
              <TextInput placeholder="Full name" />
            </Field>
            <Field label="Designation">
              <TextInput placeholder="e.g. Founder, Operations Head" />
            </Field>
            <Field label="Email Address" required>
              <TextInput type="email" placeholder="contact@brand.com" />
            </Field>
            <Field label="Phone Number" required>
              <TextInput type="tel" placeholder="+91 00000 00000" />
            </Field>
            <Field label="Support Email" hint="Shown to customers for order queries.">
              <TextInput type="email" placeholder="care@brand.com" />
            </Field>
            <Field label="Website / Instagram">
              <TextInput placeholder="https://" />
            </Field>
          </div>
        </section>

        {/* ---- Business details ---- */}
        <section>
          <SubHeading>Business Details</SubHeading>
          <div className="grid md:grid-cols-2 gap-6">
            <Field label="Business Type" required>
              <SelectInput defaultValue="">
                <option value="" disabled>
                  Select type
                </option>
                <option>Sole Proprietorship</option>
                <option>Partnership</option>
                <option>LLP</option>
                <option>Private Limited</option>
                <option>Public Limited</option>
              </SelectInput>
            </Field>
            <Field label="Year Established">
              <TextInput type="number" placeholder="2019" />
            </Field>
            <Field label="PAN Number" required>
              <TextInput placeholder="ABCDE1234F" />
            </Field>
            <Field
              label="Number of SKUs"
              hint="Approximate count of products you plan to list."
            >
              <TextInput type="number" placeholder="24" />
            </Field>
          </div>
        </section>

        {/* ---- Address ---- */}
        <section>
          <SubHeading>Registered Address</SubHeading>
          <div className="grid md:grid-cols-2 gap-6">
            <Field label="Address Line 1" required className="md:col-span-2">
              <TextInput placeholder="Building, street" />
            </Field>
            <Field label="Address Line 2" className="md:col-span-2">
              <TextInput placeholder="Area, landmark" />
            </Field>
            <Field label="City" required>
              <TextInput placeholder="Mumbai" />
            </Field>
            <Field label="State" required>
              <TextInput placeholder="Maharashtra" />
            </Field>
            <Field label="PIN Code" required>
              <TextInput placeholder="400001" />
            </Field>
            <Field label="Country" required>
              <TextInput defaultValue="India" />
            </Field>
          </div>
        </section>

        {/* ---- Verification ---- */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <BadgeCheck size={16} strokeWidth={1.3} className="text-rose" />
            <p className="text-[10px] uppercase tracking-[3px] text-dark">
              Verification
            </p>
          </div>

          <div className="bg-cream border border-rose/10 p-6 md:p-8 space-y-8">
            <p className="text-[11px] text-mauve/70 leading-relaxed max-w-2xl">
              Verification is reviewed by the RARE curation team within 3–5
              working days. Your products stay in <em>Pending</em> until GST and
              brand authorisation are approved.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <Field label="GST Number" required hint="15-character GSTIN.">
                <TextInput placeholder="27ABCDE1234F1Z5" />
              </Field>
              <Field label="FSSAI / Cosmetic Licence No.">
                <TextInput placeholder="If applicable" />
              </Field>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <UploadBox
                label="GST Certificate"
                hint="Upload the certificate issued on the GST portal."
              />
              <UploadBox
                label="Brand Authorisation Certificate"
                hint="Trademark certificate, or an authorisation letter if you are a reseller."
              />
            </div>
          </div>
        </section>

        <FormActions
          submitLabel="Submit for Review"
          note="By submitting you confirm the details are accurate and match your GST registration."
        />
      </form>
    </Panel>
  );
}
