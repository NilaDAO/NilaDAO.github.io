import { loan } from '../mock';

const FIXED_APR_TO_PERIOD = 3.2072;

export default function DebtCard({ expanded }) {
  const dueDate   = new Date(loan.dueDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  const periodicR = (loan.rateBP / FIXED_APR_TO_PERIOD / 100).toFixed(2);
  const annualR   = (loan.rateBP / 100).toFixed(1);
  const daysLeft  = Math.ceil((loan.dueDate - Date.now()) / 86_400_000);

  return (
    <div className="flex flex-col w-full h-full">
      {!expanded ? (
        <div className="flex gap-4 pt-3 items-end">
          <div>
            <div className="text-2xl font-bold text-black dark:text-white">
              {loan.outstanding.toLocaleString('en-IN')} nIN
            </div>
            <div className="text-xs text-grey mt-0.5">outstanding</div>
          </div>
          <div className="text-sm text-slate-500 dark:text-slate-400 mb-1">
            Due {daysLeft}d
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4 pt-3 pb-2">
          <div className="flex gap-3 flex-wrap">
            <div className="flex-1 bg-slate-50 dark:bg-slate-700 rounded-2xl p-3">
              <div className="text-xs text-grey uppercase tracking-wide">Outstanding</div>
              <div className="text-lg font-bold dark:text-white">{loan.outstanding.toLocaleString('en-IN')} nIN</div>
            </div>
            <div className="flex-1 bg-slate-50 dark:bg-slate-700 rounded-2xl p-3">
              <div className="text-xs text-grey uppercase tracking-wide">Due date</div>
              <div className="text-sm font-bold dark:text-white">{dueDate}</div>
            </div>
          </div>
          <div className="flex gap-3 flex-wrap">
            <div className="flex-1 bg-slate-50 dark:bg-slate-700 rounded-2xl p-3">
              <div className="text-xs text-grey uppercase tracking-wide">Rate (periodic)</div>
              <div className="text-lg font-bold dark:text-white">{periodicR}%</div>
              <div className="text-xs text-grey">{annualR}% annual</div>
            </div>
            <div className="flex-1 bg-slate-50 dark:bg-slate-700 rounded-2xl p-3">
              <div className="text-xs text-grey uppercase tracking-wide">Crop</div>
              <div className="text-sm font-bold dark:text-white">{loan.crop}</div>
              <div className="text-xs text-[#D4CF5A]">Confirmed growing</div>
            </div>
          </div>
          <div className="bg-amber-50 dark:bg-amber-900/30 rounded-2xl px-4 py-3 text-sm text-amber-700 dark:text-amber-300">
            ⚠️ Pay back before {dueDate} to avoid union cover.
          </div>
        </div>
      )}
    </div>
  );
}
