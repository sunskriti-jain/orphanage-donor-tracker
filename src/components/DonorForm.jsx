import { useState } from 'react';
import { Field, inputClass } from './ui/Field';

const COUNTRIES = [
  'Tanzania',
  'United States',
  'United Kingdom',
  'Germany',
  'Canada',
  'Australia',
  'Sweden',
  'Japan',
  'Netherlands',
  'Kenya',
  'Other',
];

export default function DonorForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(
    () => initial ?? { name: '', email: '', phone: '', country: '', notes: '' }
  );

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim()) return;
    onSubmit(form);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Field label="Full name">
        <input
          className={inputClass}
          value={form.name}
          onChange={(e) => set('name', e.target.value)}
          placeholder="e.g. Sarah Whitfield"
          required
        />
      </Field>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Email">
          <input
            type="email"
            className={inputClass}
            value={form.email}
            onChange={(e) => set('email', e.target.value)}
            placeholder="sarah@email.com"
          />
        </Field>
        <Field label="Phone">
          <input
            className={inputClass}
            value={form.phone}
            onChange={(e) => set('phone', e.target.value)}
            placeholder="+1 415 555 0142"
          />
        </Field>
      </div>
      <Field label="Country">
        <input
          list="country-list"
          className={inputClass}
          value={form.country}
          onChange={(e) => set('country', e.target.value)}
          placeholder="United States"
        />
        <datalist id="country-list">
          {COUNTRIES.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>
      </Field>
      <Field label="Notes" hint="How you met, sponsorship details, communication preferences...">
        <textarea
          className={inputClass}
          rows={3}
          value={form.notes}
          onChange={(e) => set('notes', e.target.value)}
          placeholder="Optional notes about this donor..."
        />
      </Field>
      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 rounded-xl border border-terracotta-200 py-2.5 font-semibold text-terracotta-600 transition hover:bg-terracotta-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 rounded-xl bg-terracotta-500 py-2.5 font-semibold text-white shadow-sm shadow-terracotta-500/30 transition hover:bg-terracotta-600"
        >
          {initial ? 'Save changes' : 'Add donor'}
        </button>
      </div>
    </form>
  );
}
