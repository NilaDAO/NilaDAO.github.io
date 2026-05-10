import { WalletIcon, MapPinIcon } from '@heroicons/react/24/solid';

export default function Tabs({ tab, setTab }) {
  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-50
                    bg-white dark:bg-darkgrey border-t dark:border-slate-800 border-slate-200
                    h-12 flex flex-row">
      <button
        className={`flex-1 flex items-center justify-center transition-colors
          ${tab === 'wallet' ? 'text-black dark:text-white' : 'text-slate-400'}`}
        onClick={() => setTab('wallet')}
      >
        <WalletIcon className="h-6 w-6" />
      </button>
      <button
        className={`flex-1 flex items-center justify-center transition-colors
          ${tab === 'map' ? 'text-black dark:text-white' : 'text-slate-400'}`}
        onClick={() => setTab('map')}
      >
        <MapPinIcon className="h-6 w-6" />
      </button>
    </div>
  );
}
