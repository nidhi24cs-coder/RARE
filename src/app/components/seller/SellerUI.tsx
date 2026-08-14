import { useRef, useState } from "react";
import { ChevronDown, Upload, X } from "lucide-react";
import type {
  ButtonHTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

/* ------------------------------------------------------------------ *
 * Shared building blocks for the Seller console.
 *
 * Every token here comes from the RARE Brand Bible v4 defined in
 * src/styles/theme.css — Playfair Display headings, Jost 300 body,
 * cream / linen surfaces, rose accents and 9-10px gold micro-labels.
 * These mirror the patterns already used in Partner.tsx and Dashboard.tsx
 * so the seller flow reads as part of the same site.
 * ------------------------------------------------------------------ */

export const controlBase =
  "w-full bg-cream border border-rose/10 p-3 text-sm text-mauve outline-none " +
  "focus:border-rose transition-colors placeholder:text-mauve/35";

/* ---------------------------------- type ---------------------------------- */

export function Eyebrow({
  children,
  tone = "gold",
}: {
  children: ReactNode;
  tone?: "gold" | "rose" | "cream";
}) {
  const tones = {
    gold: "text-gold",
    rose: "text-rose",
    cream: "text-cream/60",
  };

  return (
    <p className={`${tones[tone]} text-[9px] uppercase tracking-[5px]`}>
      {children}
    </p>
  );
}

export function PanelHeading({
  step,
  title,
  accent,
  description,
}: {
  step?: string;
  title: string;
  accent?: string;
  description?: string;
}) {
  return (
    <div className="mb-10 pb-6 border-b border-dark/5">
      {step && <Eyebrow tone="rose">{step}</Eyebrow>}
      <h2 className="font-playfair text-3xl text-dark mt-3">
        {title} {accent && <em className="text-rose">{accent}</em>}
      </h2>
      {description && (
        <p className="text-mauve text-sm mt-3 max-w-2xl">{description}</p>
      )}
    </div>
  );
}

export function SubHeading({ children }: { children: ReactNode }) {
  return (
    <p className="text-[10px] uppercase tracking-[3px] text-dark mb-6">
      {children}
    </p>
  );
}

/* -------------------------------- surfaces -------------------------------- */

export function Panel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`bg-linen p-8 md:p-12 shadow-sm ${className}`}>
      {children}
    </div>
  );
}

export function Divider() {
  return <div className="border-t border-dark/5 my-10" />;
}

/* ------------------------------- form fields ------------------------------ */

export function Field({
  label,
  hint,
  required,
  children,
  className = "",
}: {
  label: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`space-y-2 ${className}`}>
      <label className="block text-[10px] uppercase tracking-[2px] text-gold">
        {label}
        {required && <span className="text-terra ml-1">*</span>}
      </label>
      {children}
      {hint && (
        <p className="text-[11px] text-mauve/60 leading-relaxed">{hint}</p>
      )}
    </div>
  );
}

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  const { className = "", ...rest } = props;
  return <input {...rest} className={`${controlBase} ${className}`} />;
}

export function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const { className = "", rows = 4, ...rest } = props;
  return (
    <textarea
      {...rest}
      rows={rows}
      className={`${controlBase} resize-none leading-relaxed ${className}`}
    />
  );
}

export function SelectInput(props: SelectHTMLAttributes<HTMLSelectElement>) {
  const { className = "", children, ...rest } = props;
  return (
    <div className="relative">
      <select
        {...rest}
        className={`${controlBase} appearance-none pr-10 cursor-pointer ${className}`}
      >
        {children}
      </select>
      <ChevronDown
        size={14}
        strokeWidth={1.3}
        className="text-rose absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
      />
    </div>
  );
}

/** Currency input with a leading rupee glyph — MRP, selling price, charges. */
export function PriceInput(props: InputHTMLAttributes<HTMLInputElement>) {
  const { className = "", ...rest } = props;
  return (
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-rose">
        &#8377;
      </span>
      <input
        {...rest}
        type="number"
        min={0}
        className={`${controlBase} pl-8 ${className}`}
      />
    </div>
  );
}

/* -------------------------------- uploads --------------------------------- */

/**
 * Dashed drop target used for GST certificates, brand authorisation letters,
 * lab reports and product imagery.
 */
export function UploadBox({
  label,
  hint,
  accept = "application/pdf,image/*",
  multiple = false,
}: {
  label: string;
  hint?: string;
  accept?: string;
  multiple?: boolean;
}) {
  const [files, setFiles] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(event.target.files ?? []).map((file) => file.name);
    setFiles((current) => (multiple ? [...current, ...picked] : picked));
  };

  const remove = (name: string) =>
    setFiles((current) => current.filter((file) => file !== name));

  return (
    <div className="space-y-2">
      <label className="block text-[10px] uppercase tracking-[2px] text-gold">
        {label}
      </label>

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="w-full border border-dashed border-rose/30 bg-cream py-8 px-4 flex flex-col items-center gap-3 hover:border-rose transition-colors"
      >
        <Upload size={18} strokeWidth={1.3} className="text-rose" />
        <span className="text-[10px] uppercase tracking-[3px] text-dark">
          Choose file
        </span>
        <span className="text-[11px] text-mauve/60">PDF or JPG, up to 5 MB</span>
      </button>

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleChange}
        className="hidden"
      />

      {files.length > 0 && (
        <ul className="space-y-2 pt-1">
          {files.map((file) => (
            <li
              key={file}
              className="flex items-center justify-between bg-cream border border-rose/10 px-3 py-2"
            >
              <span className="text-[11px] text-mauve truncate pr-3">{file}</span>
              <button
                type="button"
                onClick={() => remove(file)}
                aria-label={`Remove ${file}`}
                className="text-rose hover:text-terra transition-colors shrink-0"
              >
                <X size={13} strokeWidth={1.3} />
              </button>
            </li>
          ))}
        </ul>
      )}

      {hint && <p className="text-[11px] text-mauve/60 leading-relaxed">{hint}</p>}
    </div>
  );
}

/**
 * Tag entry used for ingredient lists and product benefits — press Enter
 * or comma to commit the current value.
 */
export function ChipInput({
  label,
  placeholder,
  hint,
  initial = [],
}: {
  label: string;
  placeholder?: string;
  hint?: string;
  initial?: string[];
}) {
  const [chips, setChips] = useState<string[]>(initial);
  const [draft, setDraft] = useState("");

  const commit = () => {
    const value = draft.trim().replace(/,$/, "");
    if (value && !chips.includes(value)) setChips([...chips, value]);
    setDraft("");
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      commit();
    }
    if (event.key === "Backspace" && !draft && chips.length) {
      setChips(chips.slice(0, -1));
    }
  };

  return (
    <Field label={label} hint={hint}>
      <input
        value={draft}
        placeholder={placeholder}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={commit}
        className={controlBase}
      />
      {chips.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-1">
          {chips.map((chip) => (
            <span
              key={chip}
              className="inline-flex items-center gap-2 bg-cream border border-rose/15 px-3 py-1.5 text-[11px] text-mauve"
            >
              {chip}
              <button
                type="button"
                onClick={() => setChips(chips.filter((c) => c !== chip))}
                aria-label={`Remove ${chip}`}
                className="text-rose hover:text-terra transition-colors"
              >
                <X size={11} strokeWidth={1.5} />
              </button>
            </span>
          ))}
        </div>
      )}
    </Field>
  );
}

/* -------------------------------- feedback -------------------------------- */

export type SellerStatus =
  | "Approved"
  | "Pending"
  | "Cancelled"
  | "Out of Stock"
  | "Draft";

const statusTones: Record<SellerStatus, string> = {
  Approved: "bg-rose/12 text-terra border-rose/25",
  Pending: "bg-gold/15 text-terra border-gold/35",
  Cancelled: "bg-terra/10 text-terra border-terra/25",
  "Out of Stock": "bg-dark/5 text-mauve border-dark/10",
  Draft: "bg-dark/5 text-mauve border-dark/10",
};

export function StatusPill({ status }: { status: SellerStatus }) {
  return (
    <span
      className={`inline-block border px-3 py-1 text-[9px] uppercase tracking-[2px] whitespace-nowrap ${statusTones[status]}`}
    >
      {status}
    </span>
  );
}

export function StatTile({
  label,
  value,
  sub,
  icon: Icon,
  tone = "linen",
}: {
  label: string;
  value: string;
  sub?: string;
  icon: React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>;
  /** `cream` when the tile sits inside a linen Panel, `linen` on a cream page. */
  tone?: "linen" | "cream" | "dark";
}) {
  const isDark = tone === "dark";
  const surfaces = {
    linen: "bg-linen",
    cream: "bg-cream border border-rose/10",
    dark: "bg-dark",
  };

  return (
    <div className={`${surfaces[tone]} p-6`}>
      <div className="flex items-center gap-3 mb-3">
        <Icon
          size={18}
          strokeWidth={1.3}
          className={isDark ? "text-gold" : "text-rose"}
        />
        <p className="text-[9px] uppercase tracking-[3px] text-gold">{label}</p>
      </div>
      <p className={`font-playfair text-3xl ${isDark ? "text-cream" : "text-dark"}`}>
        {value}
      </p>
      {sub && (
        <p
          className={`text-[11px] mt-2 ${isDark ? "text-cream/50" : "text-mauve/60"}`}
        >
          {sub}
        </p>
      )}
    </div>
  );
}

/* --------------------------------- tables --------------------------------- */

export const thClass =
  "text-left text-[9px] uppercase tracking-[3px] text-gold font-normal pb-4 px-4 whitespace-nowrap";

export const tdClass = "py-4 px-4 text-sm text-mauve align-middle";

/* --------------------------------- buttons -------------------------------- */

export function PrimaryButton({
  children,
  className = "",
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode }) {
  return (
    <button
      {...rest}
      className={`bg-dark text-cream py-4 px-10 text-[10px] uppercase tracking-[4px] hover:bg-terra transition-colors ${className}`}
    >
      {children}
    </button>
  );
}

export function GhostButton({
  children,
  className = "",
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode }) {
  return (
    <button
      {...rest}
      className={`border border-rose/30 text-dark py-4 px-10 text-[10px] uppercase tracking-[4px] hover:border-rose hover:text-rose transition-colors ${className}`}
    >
      {children}
    </button>
  );
}

/** Save / cancel row that closes every editable panel. */
export function FormActions({
  submitLabel = "Save & Continue",
  note,
}: {
  submitLabel?: string;
  note?: string;
}) {
  return (
    <div className="pt-10 mt-10 border-t border-dark/5 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
      {note ? (
        <p className="text-[11px] text-mauve/60 max-w-md leading-relaxed">{note}</p>
      ) : (
        <span />
      )}
      <div className="flex gap-3 shrink-0">
        <GhostButton type="button">Save Draft</GhostButton>
        <PrimaryButton type="submit">{submitLabel}</PrimaryButton>
      </div>
    </div>
  );
}
