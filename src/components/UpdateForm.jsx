import { useState } from 'react';
import { Field, inputClass } from './ui/Field';
import { todayISO } from '../lib/dates';
import { CATEGORIES, CATEGORY_ORDER } from '../lib/categories';

export default function UpdateForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(
    () => initial ?? { category: 'general', title: '', body: '', author: '', date: todayISO() }
  );

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.body.trim()) return;
    onSubmit(form);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Field label="Category">
        <div className="flex flex-wrap gap-2">
          {CATEGORY_ORDER.map((key) => {
            const cat = CATEGORIES[key];
            const Icon = cat.icon;
            const active = form.category === key;
            return (
              <button
                type="button"
                key={key}
                onClick={() => set('category', key)}
                className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-semibold transition ${
                  active
                    ? `${cat.chipBg} ${cat.border} ${cat.text}`
                    : 'border-sand-300 text-stone-500 hover:bg-sand-100'
                }`}
              >
                <Icon className="h-3.5 w-3.5" strokeWidth={2} />
                {cat.label}
              </button>
            );
          })}
        </div>
      </Field>
      <Field label="Title">
        <input
          className={inputClass}
          value={form.title}
          onChange={(e) => set('title', e.target.value)}
          placeholder="e.g. Fresh vegetables from the garden"
          required
        />
      </Field>
      <Field label="Details">
        <textarea
          className={inputClass}
          rows={4}
          value={form.body}
          onChange={(e) => set('body', e.target.value)}
          placeholder="Tell donors what happened..."
          required
        />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Date">
          <input
            type="date"
            className={inputClass}
            value={form.date}
            onChange={(e) => set('date', e.target.value)}
            required
          />
        </Field>
        <Field label="Logged by">
          <input
            className={inputClass}
            value={form.author}
            onChange={(e) => set('author', e.target.value)}
            placeholder="e.g. Mama Grace"
          />
        </Field>
      </div>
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
          {initial ? 'Save changes' : 'Post update'}
        </button>
      </div>
    </form>
  );
}
