import { useMemo, useState } from 'react';
import Modal from './Modal';
import UpdateForm from './UpdateForm';
import { CATEGORIES, CATEGORY_ORDER } from '../lib/categories';
import { formatDate, relativeTime } from '../lib/dates';

export default function UpdatesPage({ updates, addUpdate, updateUpdate, deleteUpdate }) {
  const [filter, setFilter] = useState('all');
  const [modal, setModal] = useState(null); // null | 'new' | update object

  const sorted = useMemo(() => [...updates].sort((a, b) => b.date.localeCompare(a.date)), [updates]);
  const filtered = filter === 'all' ? sorted : sorted.filter((u) => u.category === filter);

  function handleDelete(update) {
    if (window.confirm('Delete this update?')) deleteUpdate(update.id);
  }

  return (
    <div className="mx-auto max-w-3xl px-4 pb-28 pt-6 sm:pb-10">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-terracotta-800">Updates</h1>
          <p className="text-sm text-stone-500">Daily & weekly notes about the children</p>
        </div>
        <button
          onClick={() => setModal('new')}
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-terracotta-500 px-5 py-2.5 font-semibold text-white shadow-sm shadow-terracotta-500/30 transition hover:bg-terracotta-600"
        >
          <span className="text-lg leading-none">+</span> Log update
        </button>
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold transition ${
            filter === 'all'
              ? 'border-terracotta-400 bg-terracotta-500 text-white'
              : 'border-stone-200 text-stone-500 hover:bg-stone-50'
          }`}
        >
          All
        </button>
        {CATEGORY_ORDER.map((key) => {
          const cat = CATEGORIES[key];
          const active = filter === key;
          return (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-semibold transition ${
                active ? `${cat.bg} ${cat.border} ${cat.text}` : 'border-stone-200 text-stone-500 hover:bg-stone-50'
              }`}
            >
              <span>{cat.emoji}</span>
              {cat.label}
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
        {filtered.length === 0 && (
          <div className="rounded-2xl border border-dashed border-terracotta-200 bg-white/50 p-8 text-center text-stone-400">
            No updates in this category yet.
          </div>
        )}
        {filtered.map((update) => {
          const cat = CATEGORIES[update.category];
          return (
            <div key={update.id} className="rounded-2xl border border-terracotta-100 bg-white p-4 shadow-sm">
              <div className="mb-2 flex items-start justify-between gap-3">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full ${cat.bg} ${cat.text} px-3 py-1 text-xs font-bold uppercase tracking-wide`}
                >
                  {cat.emoji} {cat.label}
                </span>
                <div className="flex shrink-0 items-center gap-1">
                  <span className="text-xs text-stone-400">{relativeTime(update.date)}</span>
                  <button
                    onClick={() => setModal(update)}
                    className="rounded-full p-1.5 text-stone-400 transition hover:bg-terracotta-100 hover:text-terracotta-600"
                    aria-label="Edit update"
                  >
                    ✎
                  </button>
                  <button
                    onClick={() => handleDelete(update)}
                    className="rounded-full p-1.5 text-stone-400 transition hover:bg-red-50 hover:text-red-500"
                    aria-label="Delete update"
                  >
                    🗑
                  </button>
                </div>
              </div>
              <h3 className="mb-1 font-display text-lg font-bold text-stone-800">{update.title}</h3>
              <p className="text-[15px] leading-relaxed text-stone-600">{update.body}</p>
              <p className="mt-3 text-xs font-semibold text-stone-400">
                — {update.author || 'Staff'}, {formatDate(update.date)}
              </p>
            </div>
          );
        })}
      </div>

      {modal && (
        <Modal title={modal === 'new' ? 'Log an update' : 'Edit update'} onClose={() => setModal(null)}>
          <UpdateForm
            initial={modal === 'new' ? null : modal}
            onCancel={() => setModal(null)}
            onSubmit={(form) => {
              if (modal === 'new') addUpdate(form);
              else updateUpdate(modal.id, form);
              setModal(null);
            }}
          />
        </Modal>
      )}
    </div>
  );
}
