import { motion, AnimatePresence } from 'framer-motion';

export default function Card({ title, type, expanded, onToggle, children }) {
  const typeColors = {
    ASSETS: 'bg-white dark:bg-slate-800',
    INVEST: 'bg-white dark:bg-slate-800',
    BORROW: 'bg-white dark:bg-slate-800',
  };

  return (
    <motion.div
      layout
      className={`rounded-3xl shadow-bottom mx-2 cursor-pointer select-none overflow-hidden
        ${typeColors[type] ?? 'bg-white dark:bg-slate-800'}`}
      onClick={onToggle}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <div className="flex items-center justify-between px-5 pt-4 pb-1">
        <span className="text-xs font-semibold text-grey uppercase tracking-wider">{title}</span>
        <motion.span
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-grey text-xs"
        >
          ▼
        </motion.span>
      </div>

      <div className="px-5 pb-5">
        {children}
      </div>

      <AnimatePresence />
    </motion.div>
  );
}
