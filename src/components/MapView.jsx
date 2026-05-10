import { field } from '../mock';
import { MapPinIcon } from '@heroicons/react/24/solid';
import { CheckCircleIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';

const STAGE_PROGRESS = {
  Germination: 10, Tillering: 30, Jointing: 45,
  Booting: 60, Flowering: 75, Grain: 88, Harvest: 100,
};

const HealthIcon = ({ health }) =>
  health === 'Healthy'
    ? <CheckCircleIcon className="h-4 w-4 text-[#D4CF5A]" />
    : health === 'Stressed'
    ? <ExclamationTriangleIcon className="h-4 w-4 text-amber-400" />
    : null;

export default function MapView() {
  const progress = STAGE_PROGRESS[field.stage] ?? 50;

  return (
    <div className="flex flex-col h-full pb-12">
      {/* Satellite-style placeholder */}
      <div
        className="relative w-full flex-shrink-0"
        style={{ height: 240 }}
      >
        {/* Layered gradient simulating farmland from above */}
        <div
          className="w-full h-full"
          style={{
            background: `
              radial-gradient(ellipse 70% 50% at 35% 55%, #4a7c3f 0%, transparent 60%),
              radial-gradient(ellipse 50% 40% at 70% 40%, #3d6e34 0%, transparent 55%),
              radial-gradient(ellipse 30% 25% at 65% 75%, #2a5e22 0%, transparent 50%),
              linear-gradient(160deg, #2e5b2a 0%, #3d7035 40%, #1a4e17 100%)
            `,
          }}
        >
          {/* Plot overlays */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="border-2 border-[#D4CF5A]/70 rounded-xl"
              style={{ width: 180, height: 110, opacity: 0.85 }}
            >
              <div className="text-[#D4CF5A] text-xs font-bold pt-1 pl-2">Main Plot</div>
            </div>
          </div>
          <div className="absolute top-14 right-12 border border-amber-400/60 rounded-lg" style={{ width: 70, height: 55 }}>
            <div className="text-amber-400 text-[10px] font-bold pt-1 pl-1">North Strip</div>
          </div>
          {/* Farm pin */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center">
            <span className="bg-white rounded-full px-2 py-0.5 text-xs font-bold text-black shadow">
              {field.farmname}
            </span>
            <MapPinIcon className="h-5 w-5 text-[#D4CF5A] mt-0.5" />
          </div>
        </div>
        {/* Beta banner */}
        <div className="absolute top-2 left-2 bg-black/50 rounded-full px-3 py-0.5 text-white text-[10px] font-semibold">
          DEMO · {field.lastScene}
        </div>
      </div>

      {/* Field info cards */}
      <div className="flex-1 overflow-y-auto bg-white dark:bg-darkgrey px-3 py-4 space-y-3">

        {/* Crop summary */}
        <div className="flex gap-3">
          <div className="flex-1 bg-slate-50 dark:bg-slate-800 rounded-2xl p-3">
            <div className="text-xs text-grey uppercase tracking-wide">Crop</div>
            <div className="font-bold dark:text-white">{field.crop}</div>
            <div className="text-xs text-[#D4CF5A] mt-0.5">{field.stage}</div>
          </div>
          <div className="flex-1 bg-slate-50 dark:bg-slate-800 rounded-2xl p-3">
            <div className="text-xs text-grey uppercase tracking-wide">Health</div>
            <div className="flex items-center gap-1 mt-0.5">
              <HealthIcon health={field.health} />
              <span className="font-bold dark:text-white">{field.health}</span>
            </div>
            <div className="text-xs text-grey mt-0.5">{field.confidence}% confidence</div>
          </div>
          <div className="flex-1 bg-slate-50 dark:bg-slate-800 rounded-2xl p-3">
            <div className="text-xs text-grey uppercase tracking-wide">Area</div>
            <div className="font-bold dark:text-white">{field.area_ha} ha</div>
            <div className="text-xs text-grey mt-0.5">{(field.area_ha * 2.47).toFixed(1)} ac</div>
          </div>
        </div>

        {/* Growth stage bar */}
        <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-4">
          <div className="flex justify-between text-xs text-grey mb-2">
            <span className="font-semibold uppercase tracking-wide">Growth Stage</span>
            <span className="font-bold text-black dark:text-white">{field.stage} · {progress}%</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2">
            <div
              className="h-2 rounded-full"
              style={{ width: `${progress}%`, background: '#D4CF5A' }}
            />
          </div>
        </div>

        {/* Yield & harvest */}
        <div className="flex gap-3">
          <div className="flex-1 bg-slate-50 dark:bg-slate-800 rounded-2xl p-3">
            <div className="text-xs text-grey uppercase tracking-wide">Est. Yield</div>
            <div className="font-bold dark:text-white">{field.yieldKgAcre.toLocaleString()} kg/ac</div>
          </div>
          <div className="flex-1 bg-slate-50 dark:bg-slate-800 rounded-2xl p-3">
            <div className="text-xs text-grey uppercase tracking-wide">Harvest Window</div>
            <div className="text-xs font-bold dark:text-white leading-tight">
              {field.harvestWindow.earliest}<br/>→ {field.harvestWindow.latest}
            </div>
          </div>
        </div>

        {/* Cluster list */}
        <div className="text-xs text-grey font-semibold uppercase tracking-wide px-1">Field Clusters</div>
        {field.clusters.map(c => (
          <div key={c.id} className="flex items-center justify-between bg-slate-50 dark:bg-slate-800 rounded-2xl px-4 py-3">
            <div className="flex items-center gap-2">
              <HealthIcon health={c.health} />
              <div>
                <div className="text-sm font-medium dark:text-white">{c.label}</div>
                <div className="text-xs text-grey">{(c.area_m2 / 10000).toFixed(2)} ha</div>
              </div>
            </div>
            {c.confidence !== null && (
              <div className="text-xs font-bold" style={{ color: c.health === 'Healthy' ? '#D4CF5A' : '#fbbf24' }}>
                {c.confidence}%
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
