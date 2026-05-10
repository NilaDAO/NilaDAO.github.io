import { tokens } from '../mock';

const TYPE_COLORS = {
  nIN:  'bg-[#D4CF5A] text-black',
  USDC: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  NILA: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  FT:   'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200',
};

const totalUsd = tokens
  .filter(t => t.usd !== null)
  .reduce((s, t) => s + t.usd, 0);

export default function AssetCard({ expanded }) {
  return (
    <div className="flex flex-col w-full h-full">
      {!expanded ? (
        <div className="flex items-end gap-3 pt-3">
          <span className="text-2xl font-bold text-black dark:text-white">
            ${totalUsd.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </span>
          <span className="text-sm text-grey mb-1">total value</span>
        </div>
      ) : (
        <div className="flex flex-col gap-3 pt-3 pb-2">
          <div className="flex justify-between text-xs text-grey font-semibold uppercase tracking-wide px-1">
            <span>Token</span><span>Balance</span>
          </div>
          {tokens.map(t => (
            <div key={t.symbol} className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${TYPE_COLORS[t.symbol] ?? 'bg-gray-100'}`}>
                  {t.symbol}
                </span>
                <span className="text-sm text-slate-600 dark:text-slate-300">{t.name}</span>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold text-black dark:text-white">
                  {t.balance.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                </div>
                {t.usd !== null && (
                  <div className="text-xs text-grey">${t.usd.toFixed(2)}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
