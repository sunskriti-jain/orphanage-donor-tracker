import { useMemo, useState } from 'react';
import { ChevronDown, Mail, Pencil, Phone, Plus, Search, Trash2 } from 'lucide-react';
import Modal from './Modal';
import DonorForm from './DonorForm';
import DonationForm from './DonationForm';
import { formatCurrency } from '../lib/format';
import { formatDate } from '../lib/dates';

export default function DonorsPage({
  donors,
  donations,
  addDonor,
  updateDonor,
  deleteDonor,
  addDonation,
  updateDonation,
  deleteDonation,
}) {
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState(null);
  const [donorModal, setDonorModal] = useState(null); // null | 'new' | donor object
  const [donationModal, setDonationModal] = useState(null); // null | { donorId, donation? }

  const donationsByDonor = useMemo(() => {
    const map = {};
    for (const d of donations) {
      (map[d.donorId] ||= []).push(d);
    }
    for (const key in map) map[key].sort((a, b) => b.date.localeCompare(a.date));
    return map;
  }, [donations]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return donors;
    return donors.filter((d) =>
      [d.name, d.email, d.country].filter(Boolean).some((v) => v.toLowerCase().includes(q))
    );
  }, [donors, query]);

  function totalFor(donorId) {
    return (donationsByDonor[donorId] || []).reduce((sum, d) => sum + d.amount, 0);
  }

  function handleDeleteDonor(donor) {
    if (window.confirm(`Remove ${donor.name} and their donation history? This can't be undone.`)) {
      deleteDonor(donor.id);
    }
  }

  function handleDeleteDonation(donation) {
    if (window.confirm('Delete this donation record?')) {
      deleteDonation(donation.id);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 pb-28 pt-8 sm:pb-12">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-brown-900">Donors</h1>
          <p className="text-sm text-stone-500">{donors.length} people supporting Tumaini</p>
        </div>
        <button
          onClick={() => setDonorModal('new')}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-brown-600 px-4 py-2.5 font-semibold text-white shadow-sm transition hover:bg-brown-700"
        >
          <Plus className="h-4 w-4" strokeWidth={2.5} /> Add donor
        </button>
      </div>

      <div className="relative mb-6">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name, email, or country..."
          className="w-full rounded-lg border border-sand-300 bg-white py-2.5 pl-10 pr-4 text-[15px] transition focus:border-brown-400 focus:outline-none focus:ring-2 focus:ring-brown-100"
        />
      </div>

      <div className="space-y-3">
        {filtered.length === 0 && (
          <div className="rounded-xl border border-dashed border-sand-300 bg-white/50 p-8 text-center text-stone-400">
            No donors match your search.
          </div>
        )}
        {filtered.map((donor) => {
          const isOpen = expandedId === donor.id;
          const history = donationsByDonor[donor.id] || [];
          return (
            <div
              key={donor.id}
              className="overflow-hidden rounded-xl border border-sand-200 bg-white shadow-sm"
            >
              <button
                onClick={() => setExpandedId(isOpen ? null : donor.id)}
                className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brown-100 font-display text-lg font-semibold text-brown-700">
                    {donor.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-stone-800">{donor.name}</p>
                    <p className="truncate text-sm text-stone-500">
                      {donor.country || 'Unknown location'} · {history.length} gift
                      {history.length === 1 ? '' : 's'}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="font-semibold text-brown-700">{formatCurrency(totalFor(donor.id))}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-stone-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </div>
              </button>

              {isOpen && (
                <div className="border-t border-sand-200 bg-sand-50/60 px-4 py-4">
                  <div className="mb-4 grid grid-cols-1 gap-1.5 text-sm text-stone-600 sm:grid-cols-2">
                    {donor.email && (
                      <p className="flex items-center gap-1.5">
                        <Mail className="h-3.5 w-3.5 text-stone-400" /> {donor.email}
                      </p>
                    )}
                    {donor.phone && (
                      <p className="flex items-center gap-1.5">
                        <Phone className="h-3.5 w-3.5 text-stone-400" /> {donor.phone}
                      </p>
                    )}
                  </div>
                  {donor.notes && (
                    <p className="mb-4 rounded-lg border border-sand-200 bg-white p-3 text-sm italic text-stone-600">
                      "{donor.notes}"
                    </p>
                  )}

                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-semibold text-stone-700">Donation history</h3>
                    <button
                      onClick={() => setDonationModal({ donorId: donor.id })}
                      className="text-sm font-semibold text-brown-700 hover:text-brown-800"
                    >
                      + Add donation
                    </button>
                  </div>

                  {history.length === 0 ? (
                    <p className="text-sm text-stone-400">No donations recorded yet.</p>
                  ) : (
                    <ul className="space-y-2">
                      {history.map((don) => (
                        <li
                          key={don.id}
                          className="flex items-center justify-between gap-3 rounded-lg border border-sand-200 bg-white px-3.5 py-2.5"
                        >
                          <div className="min-w-0">
                            <p className="font-semibold text-stone-700">
                              {formatCurrency(don.amount)}{' '}
                              <span className="font-normal text-stone-400">· {formatDate(don.date)}</span>
                            </p>
                            {don.notes && <p className="truncate text-sm text-stone-500">{don.notes}</p>}
                          </div>
                          <div className="flex shrink-0 gap-1">
                            <button
                              onClick={() => setDonationModal({ donorId: donor.id, donation: don })}
                              className="rounded-full p-1.5 text-stone-400 transition hover:bg-brown-100 hover:text-brown-700"
                              aria-label="Edit donation"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteDonation(don)}
                              className="rounded-full p-1.5 text-stone-400 transition hover:bg-red-50 hover:text-red-500"
                              aria-label="Delete donation"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-4 flex gap-2">
                    <button
                      onClick={() => setDonorModal(donor)}
                      className="flex-1 rounded-lg border border-sand-300 py-2 text-sm font-semibold text-brown-700 transition hover:bg-sand-100"
                    >
                      Edit profile
                    </button>
                    <button
                      onClick={() => handleDeleteDonor(donor)}
                      className="flex-1 rounded-lg border border-red-100 py-2 text-sm font-semibold text-red-400 transition hover:bg-red-50"
                    >
                      Remove donor
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {donorModal && (
        <Modal title={donorModal === 'new' ? 'Add a donor' : 'Edit donor'} onClose={() => setDonorModal(null)}>
          <DonorForm
            initial={donorModal === 'new' ? null : donorModal}
            onCancel={() => setDonorModal(null)}
            onSubmit={(form) => {
              if (donorModal === 'new') addDonor(form);
              else updateDonor(donorModal.id, form);
              setDonorModal(null);
            }}
          />
        </Modal>
      )}

      {donationModal && (
        <Modal
          title={donationModal.donation ? 'Edit donation' : 'Add donation'}
          onClose={() => setDonationModal(null)}
        >
          <DonationForm
            initial={donationModal.donation}
            onCancel={() => setDonationModal(null)}
            onSubmit={(form) => {
              if (donationModal.donation) updateDonation(donationModal.donation.id, form);
              else addDonation(donationModal.donorId, form);
              setDonationModal(null);
            }}
          />
        </Modal>
      )}
    </div>
  );
}
