import { useMemo } from 'react';
import { BookOpen, Calendar, HeartHandshake, HousePlus, MapPin, Stethoscope, Users } from 'lucide-react';
import { formatCurrency } from '../lib/format';
import { currentMonthKey, monthKey, formatDate, relativeTime, formatMonthYear } from '../lib/dates';
import { CATEGORIES } from '../lib/categories';
import { ORG } from '../lib/org';

const PROGRAM_ICONS = {
  'Housing & Care': HousePlus,
  Education: BookOpen,
  Healthcare: Stethoscope,
  'Community Outreach': HeartHandshake,
};

export default function Home({ donors, donations, updates, onNavigate }) {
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
    <div className="mx-auto max-w-3xl px-4 pb-28 pt-8 sm:pb-12">
      {/* About / org info */}
      <section className="mb-10 rounded-xl border border-sand-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-brown-500">
          <MapPin className="h-3.5 w-3.5" /> {ORG.location}
        </p>
        <h1 className="font-display text-3xl font-semibold text-brown-900">{ORG.name}</h1>
        <p className="mt-1 text-sm italic text-stone-400">{ORG.tagline}</p>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-stone-600">{ORG.mission}</p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <FactCard icon={Calendar} label="Founded" value={ORG.foundedYear} />
          <FactCard icon={Users} label="Children at home" value={ORG.residentChildren} />
          <FactCard icon={HeartHandshake} label="Community supported" value={`${ORG.communitySupported}+`} />
          <FactCard icon={MapPin} label="Region" value="Arusha" />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {ORG.programs.map((program) => {
            const Icon = PROGRAM_ICONS[program.name] ?? HousePlus;
            return (
              <div key={program.name} className="flex gap-3 rounded-lg border border-sand-200 bg-sand-50 p-3.5">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brown-100 text-brown-700">
                  <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-stone-800">{program.name}</p>
                  <p className="text-sm leading-snug text-stone-500">{program.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-stone-400">
          Source:{' '}
          <a
            href={ORG.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="underline decoration-sand-300 underline-offset-2 hover:text-brown-600"
          >
            {ORG.sourceLabel}
          </a>
        </p>
      </section>

      {/* Operational snapshot */}
      <div className="mb-6">
        <h2 className="font-display text-xl font-semibold text-brown-900">This month at a glance</h2>
        <p className="text-sm text-stone-500">{formatMonthYear(thisMonth)}</p>
      </div>

      <div className="mb-8 grid grid-cols-2 gap-3">
        <StatCard label="Raised this month" value={formatCurrency(stats.totalThisMonth)} sub={`${stats.giftsThisMonth} gift${stats.giftsThisMonth === 1 ? '' : 's'}`} />
        <StatCard label="Total donors" value={stats.donorCount} sub="supporting our kids" />
        <StatCard label="All-time raised" value={formatCurrency(stats.totalAllTime)} sub="since we started tracking" />
        <StatCard label="Updates logged" value={updates.length} sub="stories shared" />
      </div>

      <div className="mb-6 rounded-xl border border-sand-200 bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-stone-800">Recent donations</h2>
          <button
            onClick={() => onNavigate('donors')}
            className="text-sm font-semibold text-brown-700 hover:text-brown-800"
          >
            View all →
          </button>
        </div>
        {recentDonations.length === 0 ? (
          <p className="text-sm text-stone-400">No donations recorded yet.</p>
        ) : (
          <ul className="divide-y divide-sand-100">
            {recentDonations.map((d) => (
              <li key={d.id} className="flex items-center justify-between gap-3 py-2.5">
                <div className="min-w-0">
                  <p className="truncate font-semibold text-stone-700">
                    {donorMap[d.donorId]?.name || 'Unknown donor'}
                  </p>
                  <p className="text-xs text-stone-400">{formatDate(d.date)}</p>
                </div>
                <span className="shrink-0 font-semibold text-brown-700">{formatCurrency(d.amount)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="rounded-xl border border-sand-200 bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-stone-800">Latest updates</h2>
          <button
            onClick={() => onNavigate('updates')}
            className="text-sm font-semibold text-brown-700 hover:text-brown-800"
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
              const Icon = cat.icon;
              return (
                <li key={u.id} className="flex gap-3">
                  <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${cat.chipBg} ${cat.text}`}>
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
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

function FactCard({ icon: Icon, label, value }) {
  return (
    <div className="rounded-lg border border-sand-200 bg-sand-50 p-3">
      <Icon className="h-4 w-4 text-brown-500" strokeWidth={1.75} />
      <p className="mt-1.5 font-display text-lg font-semibold text-brown-900">{value}</p>
      <p className="text-xs text-stone-500">{label}</p>
    </div>
  );
}

function StatCard({ label, value, sub }) {
  return (
    <div className="rounded-xl border border-sand-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">{label}</p>
      <p className="mt-1 font-display text-2xl font-semibold text-brown-900">{value}</p>
      <p className="text-xs text-stone-500">{sub}</p>
    </div>
  );
}
