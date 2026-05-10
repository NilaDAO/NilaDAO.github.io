import { ArrowLeftIcon, Cog8ToothIcon, QrCodeIcon, SunIcon, MoonIcon } from '@heroicons/react/24/outline';

export default function Header({ title, onBack, onSettings, dark, onToggleDark }) {
  return (
    <div className="flex sticky top-0 justify-between items-center w-full z-10 px-1">
      <div className="w-10 h-10 m-2 flex items-center justify-center">
        {onBack
          ? <button onClick={onBack} className="rounded-full h-10 w-10 flex items-center justify-center dark:bg-slate-600 bg-gray-200">
              <ArrowLeftIcon className="h-5 w-5 text-black dark:text-white" />
            </button>
          : <button onClick={() => {}} className="rounded-full h-10 w-10 flex items-center justify-center dark:bg-slate-600 bg-gray-200">
              <QrCodeIcon className="h-5 w-5 text-black dark:text-white" />
            </button>
        }
      </div>

      {title && (
        <span className="font-bold text-sm text-black dark:text-white">{title}</span>
      )}

      <div className="flex items-center gap-1 m-2">
        <button
          onClick={onToggleDark}
          className="rounded-full h-8 w-8 flex items-center justify-center dark:bg-slate-600 bg-gray-200"
        >
          {dark
            ? <SunIcon  className="h-4 w-4 text-black dark:text-white" />
            : <MoonIcon className="h-4 w-4 text-black dark:text-white" />
          }
        </button>
        <button
          onClick={onSettings}
          className="rounded-full h-10 w-10 flex items-center justify-center dark:bg-slate-600 bg-gray-200"
        >
          <Cog8ToothIcon className="h-5 w-5 text-black dark:text-white" />
        </button>
      </div>
    </div>
  );
}
