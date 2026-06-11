"use client";

/** Shared field styles + label markup for both dynamic forms. */
const inputClass =
  "border border-[var(--gold-border)] bg-white/[0.04] px-4 py-3.5 text-sm text-white outline-none transition-colors placeholder:text-white/20 focus:border-gold";

export function Field({
  id,
  label,
  children,
  full = false,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-2 ${full ? "sm:col-span-2" : ""}`}>
      <label htmlFor={id} className="text-[10px] uppercase tracking-[2px] text-gold">
        {label}
      </label>
      {children}
    </div>
  );
}

export { inputClass };
