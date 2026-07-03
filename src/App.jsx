import { useState } from 'react';
import { useAppData } from './lib/store';
import Dashboard from './components/Dashboard';
import DonorsPage from './components/DonorsPage';
import UpdatesPage from './components/UpdatesPage';
import MonthlyReport from './components/MonthlyReport';

const TABS = [
  { key: 'dashboard', label: 'Dashboard', icon: '🏠' },
  { key: 'donors', label: 'Donors', icon: '💛' },
  { key: 'updates', label: 'Updates', icon: '📣' },
  { key: 'report', label: 'Report', icon: '📄' },
];

function App() {
  const [tab, setTab] = useState('dashboard');
  const data = useAppData();

  return (
    <div className="min-h-svh bg-cream-50">
      <header className="no-print sticky top-0 z-40 border-b border-terracotta-100 bg-cream-50/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl">🌻</span>
            <div>
              <p className="font-display text-lg font-bold leading-tight text-terracotta-700">
                Tumaini Children's Home
              </p>
              <p className="text-xs leading-tight text-stone-400">Donor & Update Tracker</p>
            </div>
          </div>
          <nav className="hidden gap-1 sm:flex">
            {TABS.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  tab === t.key
                    ? 'bg-terracotta-500 text-white shadow-sm shadow-terracotta-500/30'
                    : 'text-stone-500 hover:bg-terracotta-50'
                }`}
              >
                {t.icon} {t.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main>
        {tab === 'dashboard' && (
          <Dashboard donors={data.donors} donations={data.donations} updates={data.updates} onNavigate={setTab} />
        )}
        {tab === 'donors' && (
          <DonorsPage
            donors={data.donors}
            donations={data.donations}
            addDonor={data.addDonor}
            updateDonor={data.updateDonor}
            deleteDonor={data.deleteDonor}
            addDonation={data.addDonation}
            updateDonation={data.updateDonation}
            deleteDonation={data.deleteDonation}
          />
        )}
        {tab === 'updates' && (
          <UpdatesPage
            updates={data.updates}
            addUpdate={data.addUpdate}
            updateUpdate={data.updateUpdate}
            deleteUpdate={data.deleteUpdate}
          />
        )}
        {tab === 'report' && <MonthlyReport donors={data.donors} donations={data.donations} updates={data.updates} />}
      </main>

      <nav
        className="no-print fixed inset-x-0 bottom-0 z-40 flex border-t border-terracotta-100 bg-cream-50/95 backdrop-blur sm:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex flex-1 flex-col items-center gap-0.5 py-2.5 text-xs font-semibold transition ${
              tab === t.key ? 'text-terracotta-600' : 'text-stone-400'
            }`}
          >
            <span className="text-xl">{t.icon}</span>
            {t.label}
          </button>
        ))}
      </nav>
    </div>
  );
}

export default App;
