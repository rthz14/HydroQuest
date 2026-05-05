import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Props {
  playerName: string
  dailyGoalMl: number
  cupSizeMl: number
  onNameChange: (name: string) => void
  onGoalChange: (ml: number) => void
  onCupSizeChange: (ml: number) => void
}

const GOAL_OPTIONS = [1500, 2000, 2500, 3000, 3500]
const CUP_OPTIONS = [150, 200, 250, 300, 350, 500]

export default function SettingsPanel({
  playerName, dailyGoalMl, cupSizeMl,
  onNameChange, onGoalChange, onCupSizeChange,
}: Props) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState(playerName)

  return (
    <div className="w-full">
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full glass rounded-xl py-2.5 px-4 flex items-center justify-between text-slate-400 hover:text-white transition-colors"
      >
        <span className="flex items-center gap-2 text-sm font-medium">⚙️ Settings</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>▼</motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="glass rounded-xl mt-2 p-4 space-y-4"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            {/* Player name */}
            <div>
              <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1.5">Player Name</label>
              <div className="flex gap-2">
                <input
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="flex-1 glass rounded-lg px-3 py-2 text-sm text-white bg-transparent outline-none focus:border-water-400"
                  placeholder="Your hero name..."
                  maxLength={20}
                />
                <button
                  onClick={() => onNameChange(name)}
                  className="bg-water-600 hover:bg-water-500 rounded-lg px-3 py-2 text-sm text-white transition-colors"
                >
                  Save
                </button>
              </div>
            </div>

            {/* Daily goal */}
            <div>
              <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1.5">
                Daily Goal: <span className="text-water-400">{dailyGoalMl}ml</span>
              </label>
              <div className="flex gap-1.5 flex-wrap">
                {GOAL_OPTIONS.map(ml => (
                  <button
                    key={ml}
                    onClick={() => onGoalChange(ml)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                      dailyGoalMl === ml
                        ? 'bg-water-500 text-white'
                        : 'glass text-slate-400 hover:text-white'
                    }`}
                  >
                    {ml}ml
                  </button>
                ))}
              </div>
            </div>

            {/* Cup size */}
            <div>
              <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1.5">
                Default Cup Size: <span className="text-water-400">{cupSizeMl}ml</span>
              </label>
              <div className="flex gap-1.5 flex-wrap">
                {CUP_OPTIONS.map(ml => (
                  <button
                    key={ml}
                    onClick={() => onCupSizeChange(ml)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                      cupSizeMl === ml
                        ? 'bg-water-500 text-white'
                        : 'glass text-slate-400 hover:text-white'
                    }`}
                  >
                    {ml}ml
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
