import { motion } from 'framer-motion'
import type { Achievement } from '../store/useGameStore'

interface Props {
  achievements: Achievement[]
}

export default function AchievementGrid({ achievements }: Props) {
  const unlocked = achievements.filter(a => a.unlocked)
  const locked = achievements.filter(a => !a.unlocked)

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-white">Achievements</h3>
        <span className="text-sm text-water-400">{unlocked.length}/{achievements.length}</span>
      </div>

      {unlocked.length > 0 && (
        <div className="mb-4">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Unlocked</p>
          <div className="grid grid-cols-3 gap-2">
            {unlocked.map(a => (
              <motion.div
                key={a.id}
                className="glass-blue rounded-xl p-3 text-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200 }}
              >
                <div className="text-3xl mb-1">{a.icon}</div>
                <div className="text-xs font-semibold text-water-300">{a.name}</div>
                <div className="text-xs text-slate-500 mt-0.5">{a.description}</div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      <div>
        <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Locked</p>
        <div className="grid grid-cols-3 gap-2">
          {locked.map(a => (
            <div key={a.id} className="glass rounded-xl p-3 text-center opacity-40">
              <div className="text-3xl mb-1 grayscale">🔒</div>
              <div className="text-xs font-semibold text-slate-400">{a.name}</div>
              <div className="text-xs text-slate-600 mt-0.5">{a.description}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
