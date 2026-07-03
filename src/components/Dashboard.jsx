import { useMemo } from 'react';
import { formatCurrency } from '../lib/format';
import { currentMonthKey, monthKey, formatDate, relativeTime, formatMonthYear } from '../lib/dates';
import { CATEGORIES } from '../lib/categories';

export default function Dashboard({ donors, donations, updates, onNavigate }) {
  const thisMonth = currentMonthKey();

  const stats = useMemo(() => {
    const monthDonations = donations.filter((d) => monthKey(d.date) === thisMonth);
    const totalThisMonth = monthDonations.reduce((sum, d) => sum + d.amount, 0);
    const totalAllTime = donations.reduce((sum, d) => sum + d.amount, 0);
    return {
      totalThisMonth,
      totalAllTime,
      donorCount: donors.length,
      giftsThisMonth: monthDonations.length,
    };
  }, [donations, donors, thisMonth]);

  const recentDonations = useMemo(
    () => [...donations].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5),
    [donations]
  );

  const recentUpdates = useMemo(
    () => [...updates].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5),
    [updates]
  );

  const donorMap = useMemo(() => Object.fromEntries(donors.map((d) => [d.id, d])), [donors]);

  return (
    <div className="mx-auto max-w-3xl px-4 pb-28 pt-6 sm:pb-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-terracotta-800">Karibu! 👋</h1>
        <p className="text-sm text-stone-500">
          Here's how Tumaini Children's Home is doing in {formatMonthYear(thisMonth)}
        </p>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-3">
        <StatCard
          label="Raised this month"
          value={formatCurrency(stats.totalThisMonth)}
          sub={`${stats.giftsThisMonth} gift${stats.giftsThisMonth === 1 ? '' : 's'}`}
          color="terracotta"
        />
        <StatCard label="Total donors" value={stats.donorCount} sub="supporting our kids" color="leaf" />
        <StatCard
          label="All-time raised"
          value={formatCurrency(stats.totalAllTime)}
          sub="since we started tracking"
          color="sky-soft"
        />
        <StatCard label="Updates logged" value={updates.length} sub="stories shared" color="honey" />
      </div>

      <div className="mb-6 rounded-2xl border border-terracotta-100 bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-stone-800">Recent donations</h2>
          <button
            onClick={() => onNavigate('donors')}
            className="text-sm font-semibold text-terracotta-500 hover:text-terracotta-600"
          >
            View all →
          </button>
        </div>
        {recentDonations.length === 0 ? (
          <p className="text-sm text-stone-400">No donations recorded yet.</p>
        ) : (
          <ul className="divide-y divide-terracotta-50">
            {recentDonations.map((d) => (
              <li key={d.id} className="flex items-center justify-between gap-3 py-2.5">
                <div className="min-w-0">
                  <p className="truncate font-semibold text-stone-700">
                    {donorMap[d.donorId]?.name || 'Unknown donor'}
                  </p>
                  <p className="text-xs text-stone-400">{formatDate(d.date)}</p>
                </div>
                <span className="shrink-0 font-semibold text-leaf-600">{formatCurrency(d.amount)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="rounded-2xl border border-terracotta-100 bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-stone-800">Latest updates</h2>
          <button
            onClick={() => onNavigate('updates')}
            className="text-sm font-semibold text-terracotta-500 hover:text-terracotta-600"
          >
            View all →
          </button>
        </div>
        {recentUpdates.length === 0 ? (
          <p className="text-sm text-stone-400">No updates logged yet.</p>
        ) : (
          <ul className="space-y-3">
            {recentUpdates.map((u) => {
              const cat = CATEGORIES[u.category];
              return (
                <li key={u.id} className="flex gap-3">
                  <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${cat.bg}`}>
                    {cat.emoji}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-stone-700">{u.title}</p>
                    <p className="text-xs text-stone-400">
                      {relativeTime(u.date)} · {u.author}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value, sub, color }) {
  const colorMap = {
    terracotta: 'bg-terracotta-50 border-terracotta-100 text-terracotta-700',
    leaf: 'bg-leaf-50 border-leaf-100 text-leaf-700',
    'sky-soft': 'bg-sky-soft-50 border-sky-soft-100 text-sky-soft-600',
    honey: 'bg-honey-50 border-honey-200 text-honey-500',
  };
  return (
    <div className={`rounded-2xl border p-4 ${colorMap[color]}`}>
      <p className="text-xs font-semibold uppercase tracking-wide opacity-70">{label}</p>
      <p className="mt-1 font-display text-2xl font-bold">{value}</p>
      <p className="text-xs opacity-70">{sub}</p>
    </div>
  );
}
