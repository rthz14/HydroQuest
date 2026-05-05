import { motion } from 'framer-motion'

interface Props {
  xp: number
  xpToNextLevel: number
  level: number
  totalXp: number
}

export default function XPBar({ xp, xpToNextLevel, level, totalXp }: Props) {
  const percentage = Math.min(100, (xp / xpToNextLevel) * 100)

  return (
    <div className="glass rounded-2xl p-4 w-full">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-water-400 to-water-600 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-water-500/30">
            {level}
          </div>
          <div>
            <div className="text-xs text-water-300 uppercase tracking-widest">Level</div>
            <div className="text-sm font-semibold text-white">{getLevelTitle(level)}</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs text-slate-400">{xp} / {xpToNextLevel} XP</div>
          <div className="text-xs text-slate-500">{totalXp} total XP</div>
        </div>
      </div>

      <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-water-500 to-cyan-400 relative"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ type: 'spring', stiffness: 60, damping: 15 }}
        >
          <div className="absolute inset-0 bg-white/20 rounded-full animate-pulse" />
        </motion.div>
      </div>
    </div>
  )
}

function getLevelTitle(level: number): string {
  if (level < 3) return 'Thirsty Beginner'
  if (level < 5) return 'Hydration Rookie'
  if (level < 8) return 'Water Warrior'
  if (level < 12) return 'Aqua Adept'
  if (level < 16) return 'Hydro Hero'
  if (level < 20) return 'Stream Master'
  if (level < 25) return 'Ocean Sage'
  return 'Legendary Hydrator'
}
