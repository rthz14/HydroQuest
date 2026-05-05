import { motion, AnimatePresence } from 'framer-motion'
import type { LogEntry } from '../store/useGameStore'

interface Props {
  log: LogEntry[]
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export default function DrinkLog({ log }: Props) {
  const today = new Date().toISOString().split('T')[0]
  const todayLog = log.filter(e => e.timestamp.split('T')[0] === today)

  if (todayLog.length === 0) {
    return (
      <div className="w-full glass rounded-2xl p-4 text-center">
        <p className="text-slate-500 text-sm">No drinks logged today yet</p>
        <p className="text-slate-600 text-xs mt-1">Tap the button above to start!</p>
      </div>
    )
  }

  return (
    <div className="w-full">
      <h3 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
        📋 Today's Log
        <span className="text-xs text-slate-500">({todayLog.length} drinks)</span>
      </h3>
      <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
        <AnimatePresence>
          {todayLog.map((entry, i) => (
            <motion.div
              key={entry.id}
              className="glass rounded-xl px-3 py-2 flex items-center justify-between"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ delay: i * 0.03 }}
            >
              <div className="flex items-center gap-2">
                <span className="text-water-400 text-sm">💧</span>
                <span className="text-white font-medium text-sm">{entry.amount}ml</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-yellow-500 text-xs font-semibold">+{entry.xpGained} XP</span>
                <span className="text-slate-500 text-xs">{formatTime(entry.timestamp)}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
