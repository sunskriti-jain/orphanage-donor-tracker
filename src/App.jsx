import { useState } from 'react';
import { FileText, Heart, Home as HomeIcon, NotebookText } from 'lucide-react';
import { useAppData } from './lib/store';
import Home from './components/Home';
import DonorsPage from './components/DonorsPage';
import UpdatesPage from './components/UpdatesPage';
import MonthlyReport from './components/MonthlyReport';
import { ORG } from './lib/org';

const TABS = [
  { key: 'home', label: 'Home', icon: HomeIcon },
  { key: 'donors', label: 'Donors', icon: Heart },
  { key: 'updates', label: 'Updates', icon: NotebookText },
  { key: 'report', label: 'Report', icon: FileText },
];

function App() {
  const [tab, setTab] = useState('home');
  const data = useAppData();

  return (
    <div className="min-h-svh bg-sand-50">
      <header className="no-print sticky top-0 z-40 border-b border-sand-200 bg-sand-50/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brown-700 font-display text-base font-semibold text-white">
              T
            </div>
            <div>
              <p className="font-display text-lg font-semibold leading-tight text-brown-900">{ORG.name}</p>
              <p className="text-xs leading-tight text-stone-400">Donor & Impact Tracker</p>
            </div>
          </div>
          <nav className="hidden gap-1 sm:flex">
            {TABS.map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.key}
                  onClick={() => setTab(t.key)}
                  className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                    tab === t.key ? 'bg-brown-700 text-white' : 'text-stone-500 hover:bg-sand-100'
                  }`}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                  {t.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main>
        {tab === 'home' && (
          <Home donors={data.donors} donations={data.donations} updates={data.updates} onNavigate={setTab} />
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
        className="no-print fixed inset-x-0 bottom-0 z-40 flex border-t border-sand-200 bg-sand-50/95 backdrop-blur sm:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex flex-1 flex-col items-center gap-1 py-2.5 text-xs font-semibold transition ${
                tab === t.key ? 'text-brown-700' : 'text-stone-400'
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={1.75} />
              {t.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

export default App;
