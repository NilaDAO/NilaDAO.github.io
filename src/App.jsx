import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/Header';
import Tabs from './components/Tabs';
import Card from './components/Card';
import AssetCard from './components/AssetCard';
import InvestCard from './components/InvestCard';
import DebtCard from './components/DebtCard';
import MapView from './components/MapView';
import { user, loan } from './mock';

const CARDS = [
  { id: 'assets', type: 'ASSETS', title: 'Assets and Certificates' },
  { id: 'invest', type: 'INVEST', title: 'Invest and Borrow' },
  { id: 'borrow', type: 'BORROW', title: `${loan.loanType} · Due in ${Math.ceil((loan.dueDate - Date.now()) / 86_400_000)}d` },
];

function cardContent(id, expanded) {
  if (id === 'assets') return <AssetCard expanded={expanded} />;
  if (id === 'invest') return <InvestCard expanded={expanded} />;
  if (id === 'borrow') return <DebtCard expanded={expanded} />;
  return null;
}

export default function App() {
  const [dark, setDark]           = useState(false);
  const [tab, setTab]             = useState('wallet');
  const [expandedId, setExpanded] = useState(null);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  const onToggle = (id) => setExpanded(prev => prev === id ? null : id);

  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-white to-slate-100 dark:from-darkgrey dark:to-slate-800 relative">
      <div className="demo-badge">DEMO</div>

      {/* Header */}
      <Header
        title={expandedId ? CARDS.find(c => c.id === expandedId)?.title : null}
        onBack={expandedId ? () => setExpanded(null) : null}
        onSettings={() => setShowSettings(s => !s)}
        dark={dark}
        onToggleDark={() => setDark(d => !d)}
      />

      {/* Settings overlay */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            key="settings"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-14 right-3 z-50 w-64 bg-white dark:bg-slate-800 rounded-2xl shadow-bottom p-4 text-sm"
          >
            <div className="font-bold text-black dark:text-white mb-3">Settings</div>
            <div className="space-y-2 text-grey">
              <div className="flex justify-between">
                <span>Name</span><span className="text-black dark:text-white">{user.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Union</span><span className="text-black dark:text-white">{user.union.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Address</span><span className="text-black dark:text-white font-mono text-xs">{user.address}</span>
              </div>
              <div className="flex justify-between">
                <span>Network</span><span className="text-[#D4CF5A] font-semibold">Polygon</span>
              </div>
            </div>
            <div className="mt-4 bg-slate-50 dark:bg-slate-700 rounded-xl p-3 text-xs text-grey text-center">
              This is a read-only demo. Connect your wallet in the PWA to transact.
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="flex-1 overflow-y-auto pb-16">
        {tab === 'wallet' && (
          <motion.div
            key="wallet"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col gap-3 py-2"
          >
            {CARDS.map(c => (
              <Card
                key={c.id}
                title={c.title}
                type={c.type}
                expanded={expandedId === c.id}
                onToggle={() => onToggle(c.id)}
              >
                {cardContent(c.id, expandedId === c.id)}
              </Card>
            ))}

            {/* Footer CTA */}
            <div className="mx-4 mt-2 bg-[#D4CF5A]/10 dark:bg-[#D4CF5A]/5 rounded-3xl p-4 text-center">
              <p className="text-sm font-semibold text-black dark:text-white">NilaDAO Agricultural DeFi</p>
              <p className="text-xs text-grey mt-1">
                Transparent on-chain lending for smallholder farmers.
              </p>
              <a
                href="https://github.com/NilaDAO"
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-3 bg-[#D4CF5A] text-black text-xs font-bold rounded-full px-5 py-2"
              >
                View on GitHub
              </a>
            </div>
          </motion.div>
        )}

        {tab === 'map' && (
          <motion.div
            key="map"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full"
          >
            <MapView />
          </motion.div>
        )}
      </div>

      <Tabs tab={tab} setTab={setTab} />
    </div>
  );
}
