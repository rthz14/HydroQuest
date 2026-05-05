import { motion, AnimatePresence } from 'framer-motion'
import type { NewlyUnlocked } from '../store/useGameStore'

interface Props {
  data: NewlyUnlocked | null
  onClose: () => void
}

export default function UnlockModal({ data, onClose }: Props) {
  return (
    <AnimatePresence>
      {data && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

          <motion.div
            className="relative glass-blue rounded-3xl p-6 max-w-sm w-full text-center shadow-2xl shadow-water-500/30"
            initial={{ scale: 0.5, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.5, y: 50 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            onClick={e => e.stopPropagation()}
          >
            {/* Particles */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 rounded-full bg-water-400"
                style={{ left: '50%', top: '50%' }}
                animate={{
                  x: Math.cos((i / 8) * Math.PI * 2) * 80,
                  y: Math.sin((i / 8) * Math.PI * 2) * 80,
                  opacity: [1, 0],
                  scale: [1, 0],
                }}
                transition={{ duration: 1, delay: 0.2 }}
              />
            ))}

            {data.levelUp && (
              <div className="mb-4">
                <motion.div
                  className="text-6xl mb-2"
                  animate={{ rotate: [0, -10, 10, -5, 5, 0], scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.6 }}
                >
                  ⬆️
                </motion.div>
                <h2 className="text-2xl font-bold text-white text-glow">Level Up!</h2>
                <p className="text-water-300 text-lg font-semibold">Level {data.newLevel}</p>
              </div>
            )}

            {data.achievements.length > 0 && (
              <div>
                <p className="text-yellow-400 font-bold text-sm uppercase tracking-widest mb-3">
                  Achievement{data.achievements.length > 1 ? 's' : ''} Unlocked!
                </p>
                <div className="space-y-2">
                  {data.achievements.map(a => (
                    <motion.div
                      key={a.id}
                      className="flex items-center gap-3 glass rounded-xl p-3"
                      initial={{ x: -30, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 200 }}
                    >
                      <span className="text-3xl">{a.icon}</span>
                      <div className="text-left">
                        <div className="text-white font-bold text-sm">{a.name}</div>
                        <div className="text-slate-400 text-xs">{a.description}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            <motion.button
              className="mt-5 w-full bg-water-500 hover:bg-water-400 text-white font-bold rounded-xl py-3 transition-colors"
              whileTap={{ scale: 0.95 }}
              onClick={onClose}
            >
              Awesome! 🎉
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
