import { investments } from '../mock';

const CROP_COLORS = {
  Rice:    '#D4CF5A',
  Coconut: '#86efac',
  Banana:  '#fde68a',
};

export default function InvestCard({ expanded }) {
  const { totalInvested, totalRewards, apr, capRate, funds } = investments;
  return (
    <div className="flex flex-col w-full h-full">
      {!expanded ? (
        <div className="flex gap-6 pt-3">
          <div>
            <div className="text-xl font-bold text-black dark:text-white">
              {totalInvested.toLocaleString('en-IN')} nIN
            </div>
            <div className="text-xs text-grey mt-0.5">invested</div>
          </div>
          <div>
            <div className="text-xl font-bold text-[#D4CF5A]">
              +{totalRewards.toLocaleString('en-IN')} nIN
            </div>
            <div className="text-xs text-grey mt-0.5">rewards</div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4 pt-3 pb-2">
          <div className="flex gap-4 flex-wrap">
            <div className="flex-1 bg-slate-50 dark:bg-slate-700 rounded-2xl p-3">
              <div className="text-xs text-grey uppercase tracking-wide">Invested</div>
              <div className="text-lg font-bold dark:text-white">{totalInvested.toLocaleString('en-IN')} nIN</div>
            </div>
            <div className="flex-1 bg-slate-50 dark:bg-slate-700 rounded-2xl p-3">
              <div className="text-xs text-grey uppercase tracking-wide">Earned</div>
              <div className="text-lg font-bold text-[#D4CF5A]">+{totalRewards.toLocaleString('en-IN')} nIN</div>
            </div>
            <div className="flex-1 bg-slate-50 dark:bg-slate-700 rounded-2xl p-3">
              <div className="text-xs text-grey uppercase tracking-wide">Avg APR</div>
              <div className="text-lg font-bold dark:text-white">{apr}%</div>
            </div>
            <div className="flex-1 bg-slate-50 dark:bg-slate-700 rounded-2xl p-3">
              <div className="text-xs text-grey uppercase tracking-wide">Cap Rate</div>
              <div className="text-lg font-bold dark:text-white">{capRate}</div>
            </div>
          </div>

          <div className="text-xs text-grey font-semibold uppercase tracking-wide px-1 mt-1">Active Funds</div>
          {funds.map(f => (
            <div key={f.name} className="flex flex-col gap-1.5 px-1">
              <div className="flex justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block h-2 w-2 rounded-full"
                    style={{ background: CROP_COLORS[f.crop] ?? '#888' }}
                  />
                  <span className="text-sm font-medium dark:text-white">{f.name}</span>
                </div>
                <span className="text-sm font-semibold text-[#D4CF5A]">{f.apr}%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-1.5">
                <div
                  className="h-1.5 rounded-full"
                  style={{ width: `${f.filled}%`, background: CROP_COLORS[f.crop] ?? '#888' }}
                />
              </div>
              <div className="flex justify-between text-xs text-grey">
                <span>TVL: {f.tvl.toLocaleString('en-IN')} nIN</span>
                <span>{f.filled}% filled</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
