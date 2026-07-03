import { useMemo, useState } from 'react';
import { monthOptions, monthKey, formatMonthYear, formatDate } from '../lib/dates';
import { formatCurrency } from '../lib/format';
import { CATEGORIES, CATEGORY_ORDER } from '../lib/categories';

export default function MonthlyReport({ donors, donations, updates }) {
  const options = useMemo(() => monthOptions(12), []);
  const [selectedMonth, setSelectedMonth] = useState(options[0].key);

  const donorMap = useMemo(() => Object.fromEntries(donors.map((d) => [d.id, d])), [donors]);

  const monthDonations = useMemo(
    () =>
      donations
        .filter((d) => monthKey(d.date) === selectedMonth)
        .sort((a, b) => a.date.localeCompare(b.date)),
    [donations, selectedMonth]
  );

  const monthUpdates = useMemo(
    () => updates.filter((u) => monthKey(u.date) === selectedMonth).sort((a, b) => a.date.localeCompare(b.date)),
    [updates, selectedMonth]
  );

  const totalRaised = monthDonations.reduce((sum, d) => sum + d.amount, 0);
  const uniqueDonorIds = new Set(monthDonations.map((d) => d.donorId));

  const updatesByCategory = useMemo(() => {
    const map = { meals: [], health: [], education: [], general: [] };
    for (const u of monthUpdates) (map[u.category] ||= []).push(u);
    return map;
  }, [monthUpdates]);

  const generatedOn = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <div className="mx-auto max-w-3xl px-4 pb-28 pt-6 sm:pb-10">
      <div className="no-print mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-terracotta-800">Monthly Report</h1>
          <p className="text-sm text-stone-500">Auto-generated summary, ready to email or print</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="rounded-xl border border-terracotta-200 bg-white px-3.5 py-2.5 text-[15px] font-semibold text-terracotta-700 transition focus:border-terracotta-400 focus:outline-none focus:ring-2 focus:ring-terracotta-200"
          >
            {options.map((o) => (
              <option key={o.key} value={o.key}>
                {o.label}
              </option>
            ))}
          </select>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-full bg-terracotta-500 px-5 py-2.5 font-semibold text-white shadow-sm shadow-terracotta-500/30 transition hover:bg-terracotta-600"
          >
            🖨 Print
          </button>
        </div>
      </div>

      <div className="rounded-3xl border border-terracotta-100 bg-white p-6 shadow-sm sm:p-10 print:rounded-none print:border-0 print:shadow-none">
        <header className="mb-8 border-b-2 border-terracotta-200 pb-6 text-center">
          <p className="text-4xl">🌻</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-terracotta-700">Tumaini Children's Home</h1>
          <p className="text-sm text-stone-500">Arusha, Tanzania · tumainichildrenshome.org</p>
          <h2 className="mt-4 font-display text-xl font-bold text-stone-700">
            Monthly Report — {formatMonthYear(selectedMonth)}
          </h2>
        </header>

        <section className="mb-8">
          <p className="text-[15px] leading-relaxed text-stone-600">
            Dear Friend of Tumaini, thank you for standing with our children this month. Below is a summary of the
            generosity we received and the moments it made possible for the children in our care.
          </p>
        </section>

        <section className="mb-8 grid grid-cols-3 gap-3 text-center">
          <div className="rounded-2xl bg-terracotta-50 p-4">
            <p className="font-display text-2xl font-bold text-terracotta-700">{formatCurrency(totalRaised)}</p>
            <p className="text-xs font-semibold uppercase tracking-wide text-terracotta-500">Raised this month</p>
          </div>
          <div className="rounded-2xl bg-leaf-50 p-4">
            <p className="font-display text-2xl font-bold text-leaf-700">{uniqueDonorIds.size}</p>
            <p className="text-xs font-semibold uppercase tracking-wide text-leaf-600">Donors who gave</p>
          </div>
          <div className="rounded-2xl bg-sky-soft-50 p-4">
            <p className="font-display text-2xl font-bold text-sky-soft-600">{monthUpdates.length}</p>
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-soft-500">Updates shared</p>
          </div>
        </section>

        <section className="mb-8">
          <h3 className="mb-3 border-b border-terracotta-100 pb-2 font-display text-lg font-bold text-stone-800">
            Donations received
          </h3>
          {monthDonations.length === 0 ? (
            <p className="text-sm text-stone-400">No donations were recorded this month.</p>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-stone-400">
                  <th className="pb-2 font-semibold">Donor</th>
                  <th className="pb-2 font-semibold">Date</th>
                  <th className="pb-2 text-right font-semibold">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-terracotta-50">
                {monthDonations.map((d) => (
                  <tr key={d.id}>
                    <td className="py-2 text-stone-700">{donorMap[d.donorId]?.name || 'Anonymous'}</td>
                    <td className="py-2 text-stone-500">{formatDate(d.date)}</td>
                    <td className="py-2 text-right font-semibold text-leaf-600">{formatCurrency(d.amount)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-terracotta-200">
                  <td colSpan={2} className="pt-2 font-semibold text-stone-700">
                    Total
                  </td>
                  <td className="pt-2 text-right font-bold text-terracotta-700">{formatCurrency(totalRaised)}</td>
                </tr>
              </tfoot>
            </table>
          )}
        </section>

        <section className="mb-4">
          <h3 className="mb-3 border-b border-terracotta-100 pb-2 font-display text-lg font-bold text-stone-800">
            Life at Tumaini this month
          </h3>
          {monthUpdates.length === 0 ? (
            <p className="text-sm text-stone-400">No updates were logged this month.</p>
          ) : (
            <div className="space-y-5">
              {CATEGORY_ORDER.map((key) => {
                const items = updatesByCategory[key];
                if (!items || items.length === 0) return null;
                const cat = CATEGORIES[key];
                return (
                  <div key={key}>
                    <p
                      className={`mb-2 inline-flex items-center gap-1.5 rounded-full ${cat.bg} ${cat.text} px-3 py-1 text-xs font-bold uppercase tracking-wide`}
                    >
                      {cat.emoji} {cat.label}
                    </p>
                    <ul className="space-y-3">
                      {items.map((u) => (
                        <li key={u.id} className="border-l-2 border-terracotta-100 pl-3">
                          <p className="font-semibold text-stone-700">
                            {u.title}{' '}
                            <span className="text-xs font-normal text-stone-400">— {formatDate(u.date)}</span>
                          </p>
                          <p className="text-sm leading-relaxed text-stone-600">{u.body}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <footer className="mt-10 border-t-2 border-terracotta-200 pt-6 text-center">
          <p className="text-[15px] leading-relaxed text-stone-600">
            Asante sana — thank you so much — for your generosity and for believing in our children. Every gift, big
            or small, helps us provide meals, healthcare, education, and a loving home. We couldn't do this without
            you.
          </p>
          <p className="mt-4 font-display font-bold text-terracotta-700">
            With gratitude,
            <br />
            The Tumaini Children's Home Team
          </p>
          <p className="mt-4 text-xs text-stone-400">Report generated on {generatedOn}</p>
        </footer>
      </div>
    </div>
  );
}
