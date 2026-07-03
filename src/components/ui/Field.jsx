export function Field({ label, children, hint }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-terracotta-800">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-stone-400">{hint}</span>}
    </label>
  );
}

export const inputClass =
  'w-full rounded-xl border border-terracotta-200 bg-white px-3.5 py-2.5 text-[15px] text-stone-800 placeholder:text-stone-400 focus:border-terracotta-400 focus:outline-none focus:ring-2 focus:ring-terracotta-200 transition';
