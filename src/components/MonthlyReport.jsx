import { useMemo, useState } from 'react';
import { Printer } from 'lucide-react';
import { monthOptions, monthKey, formatMonthYear, formatDate } from '../lib/dates';
import { formatCurrency } from '../lib/format';
import { CATEGORIES, CATEGORY_ORDER } from '../lib/categories';
import { ORG } from '../lib/org';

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
    <div className="mx-auto max-w-3xl px-4 pb-28 pt-8 sm:pb-12">
      <div className="no-print mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-brown-900">Monthly Report</h1>
          <p className="text-sm text-stone-500">Auto-generated summary, ready to email or print</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="rounded-lg border border-sand-300 bg-white px-3.5 py-2.5 text-[15px] font-semibold text-brown-800 transition focus:border-brown-400 focus:outline-none focus:ring-2 focus:ring-brown-100"
          >
            {options.map((o) => (
              <option key={o.key} value={o.key}>
                {o.label}
              </option>
            ))}
          </select>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-brown-600 px-4 py-2.5 font-semibold text-white shadow-sm transition hover:bg-brown-700"
          >
            <Printer className="h-4 w-4" strokeWidth={2} /> Print
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-sand-200 bg-white p-6 shadow-sm sm:p-10 print:rounded-none print:border-0 print:shadow-none">
        <header className="mb-8 border-b-2 border-sand-200 pb-6 text-center">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-lg bg-brown-700 font-display text-xl font-semibold text-white">
            T
          </div>
          <h1 className="mt-3 font-display text-3xl font-semibold text-brown-900">{ORG.name}</h1>
          <p className="text-sm text-stone-500">{ORG.location}</p>
          <h2 className="mt-4 font-display text-xl font-semibold text-stone-700">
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
          <div className="rounded-lg border border-sand-200 bg-sand-50 p-4">
            <p className="font-display text-2xl font-semibold text-brown-800">{formatCurrency(totalRaised)}</p>
            <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">Raised this month</p>
          </div>
          <div className="rounded-lg border border-sand-200 bg-sand-50 p-4">
            <p className="font-display text-2xl font-semibold text-brown-800">{uniqueDonorIds.size}</p>
            <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">Donors who gave</p>
          </div>
          <div className="rounded-lg border border-sand-200 bg-sand-50 p-4">
            <p className="font-display text-2xl font-semibold text-brown-800">{monthUpdates.length}</p>
            <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">Updates shared</p>
          </div>
        </section>

        <section className="mb-8">
          <h3 className="mb-3 border-b border-sand-200 pb-2 font-display text-lg font-semibold text-stone-800">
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
              <tbody className="divide-y divide-sand-100">
                {monthDonations.map((d) => (
                  <tr key={d.id}>
                    <td className="py-2 text-stone-700">{donorMap[d.donorId]?.name || 'Anonymous'}</td>
                    <td className="py-2 text-stone-500">{formatDate(d.date)}</td>
                    <td className="py-2 text-right font-semibold text-brown-700">{formatCurrency(d.amount)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-sand-200">
                  <td colSpan={2} className="pt-2 font-semibold text-stone-700">
                    Total
                  </td>
                  <td className="pt-2 text-right font-bold text-brown-800">{formatCurrency(totalRaised)}</td>
                </tr>
              </tfoot>
            </table>
          )}
        </section>

        <section className="mb-4">
          <h3 className="mb-3 border-b border-sand-200 pb-2 font-display text-lg font-semibold text-stone-800">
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
                const Icon = cat.icon;
                return (
                  <div key={key}>
                    <p
                      className={`mb-2 inline-flex items-center gap-1.5 rounded-full ${cat.chipBg} ${cat.text} px-3 py-1 text-xs font-bold uppercase tracking-wide`}
                    >
                      <Icon className="h-3 w-3" strokeWidth={2.5} /> {cat.label}
                    </p>
                    <ul className="space-y-3">
                      {items.map((u) => (
                        <li key={u.id} className="border-l-2 border-sand-200 pl-3">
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

        <footer className="mt-10 border-t-2 border-sand-200 pt-6 text-center">
          <p className="text-[15px] leading-relaxed text-stone-600">
            Asante sana — thank you so much — for your generosity and for believing in our children. Every gift, big
            or small, helps us provide meals, healthcare, education, and a loving home. We couldn't do this without
            you.
          </p>
          <p className="mt-4 font-display font-semibold text-brown-800">
            With gratitude,
            <br />
            The {ORG.shortName} Team
          </p>
          <p className="mt-4 text-xs text-stone-400">Report generated on {generatedOn}</p>
        </footer>
      </div>
    </div>
  );
}
