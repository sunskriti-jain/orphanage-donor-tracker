import { useState } from 'react';
import { Field, inputClass } from './ui/Field';
import { todayISO } from '../lib/dates';

export default function DonationForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(() => initial ?? { amount: '', date: todayISO(), notes: '' });

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const amount = parseFloat(form.amount);
    if (!amount || amount <= 0 || !form.date) return;
    onSubmit({ ...form, amount });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Field label="Amount (USD)">
          <input
            type="number"
            min="0"
            step="0.01"
            className={inputClass}
            value={form.amount}
            onChange={(e) => set('amount', e.target.value)}
            placeholder="150"
            required
          />
        </Field>
        <Field label="Date">
          <input
            type="date"
            className={inputClass}
            value={form.date}
            onChange={(e) => set('date', e.target.value)}
            required
          />
        </Field>
      </div>
      <Field label="Notes" hint="What was this gift for?">
        <textarea
          className={inputClass}
          rows={3}
          value={form.notes}
          onChange={(e) => set('notes', e.target.value)}
          placeholder="e.g. Monthly sponsorship gift"
        />
      </Field>
      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 rounded-lg border border-sand-300 py-2.5 font-semibold text-brown-700 transition hover:bg-sand-100"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 rounded-lg bg-brown-600 py-2.5 font-semibold text-white shadow-sm transition hover:bg-brown-700"
        >
          {initial ? 'Save changes' : 'Add donation'}
        </button>
      </div>
    </form>
  );
}
