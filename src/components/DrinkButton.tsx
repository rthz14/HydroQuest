import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Props {
  cupSizeMl: number
  onDrink: (ml: number) => void
}

const QUICK_AMOUNTS = [150, 250, 350, 500]

export default function DrinkButton({ cupSizeMl, onDrink }: Props) {
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([])
  const [xpPopups, setXpPopups] = useState<{ id: number; xp: number }[]>([])
  const [customOpen, setCustomOpen] = useState(false)
  const [customAmount, setCustomAmount] = useState('')

  function handleDrink(ml: number, event?: React.MouseEvent) {
    // Ripple effect
    const rect = (event?.currentTarget as HTMLElement)?.getBoundingClientRect()
    const x = event ? event.clientX - (rect?.left ?? 0) : 50
    const y = event ? event.clientY - (rect?.top ?? 0) : 50
    const id = Date.now()
    setRipples(prev => [...prev, { id, x, y }])
    setTimeout(() => setRipples(prev => prev.filter(r => r.id !== id)), 800)

    // XP popup
    const xp = Math.floor(ml / 10)
    const xpId = Date.now() + 1
    setXpPopups(prev => [...prev, { id: xpId, xp }])
    setTimeout(() => setXpPopups(prev => prev.filter(p => p.id !== xpId)), 1500)

    onDrink(ml)
  }

  function handleCustomSubmit() {
    const ml = parseInt(customAmount)
    if (ml > 0 && ml <= 2000) {
      handleDrink(ml)
      setCustomAmount('')
      setCustomOpen(false)
    }
  }

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      {/* Main drink button */}
      <div className="relative">
        <AnimatePresence>
          {xpPopups.map(popup => (
            <motion.div
              key={popup.id}
              className="absolute -top-2 left-1/2 -translate-x-1/2 text-yellow-400 font-bold text-lg pointer-events-none z-10"
              initial={{ y: 0, opacity: 1 }}
              animate={{ y: -60, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            >
              +{popup.xp} XP
            </motion.div>
          ))}
        </AnimatePresence>

        <motion.button
          className="relative w-32 h-32 rounded-full bg-gradient-to-br from-water-400 via-water-500 to-water-700 text-white font-bold text-lg shadow-2xl shadow-water-500/50 overflow-hidden select-none"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.92 }}
          onClick={(e) => handleDrink(cupSizeMl, e)}
          style={{
            boxShadow: '0 0 30px rgba(6, 170, 234, 0.4), 0 10px 40px rgba(6, 170, 234, 0.2)',
          }}
        >
          {ripples.map(r => (
            <motion.span
              key={r.id}
              className="absolute rounded-full bg-white/30 pointer-events-none"
              style={{ left: r.x - 10, top: r.y - 10, width: 20, height: 20 }}
              animate={{ scale: 8, opacity: 0 }}
              transition={{ duration: 0.8 }}
            />
          ))}
          <div className="flex flex-col items-center gap-1">
            <span className="text-4xl">💧</span>
            <span className="text-xs font-semibold opacity-90">{cupSizeMl}ml</span>
          </div>
        </motion.button>
      </div>

      <p className="text-slate-400 text-xs">Tap to log a drink</p>

      {/* Quick amount buttons */}
      <div className="flex gap-2 flex-wrap justify-center">
        {QUICK_AMOUNTS.map(ml => (
          <motion.button
            key={ml}
            className="glass-blue rounded-xl px-3 py-2 text-sm text-water-300 font-medium hover:bg-water-500/20 transition-colors"
            whileTap={{ scale: 0.92 }}
            onClick={(e) => handleDrink(ml, e)}
          >
            {ml}ml
          </motion.button>
        ))}
        <motion.button
          className="glass rounded-xl px-3 py-2 text-sm text-slate-400 font-medium hover:bg-white/10 transition-colors"
          whileTap={{ scale: 0.92 }}
          onClick={() => setCustomOpen(v => !v)}
        >
          Custom
        </motion.button>
      </div>

      {/* Custom amount input */}
      <AnimatePresence>
        {customOpen && (
          <motion.div
            className="flex gap-2 items-center"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <input
              type="number"
              value={customAmount}
              onChange={e => setCustomAmount(e.target.value)}
              placeholder="Amount (ml)"
              className="glass rounded-xl px-3 py-2 text-sm text-white w-32 bg-transparent outline-none focus:border-water-400 placeholder-slate-500"
              onKeyDown={e => e.key === 'Enter' && handleCustomSubmit()}
              autoFocus
              min={1}
              max={2000}
            />
            <motion.button
              className="bg-water-500 hover:bg-water-400 rounded-xl px-3 py-2 text-sm text-white font-medium transition-colors"
              whileTap={{ scale: 0.92 }}
              onClick={handleCustomSubmit}
            >
              Log
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
