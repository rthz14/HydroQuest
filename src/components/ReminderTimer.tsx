import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Props {
  intervalMinutes: number
  onIntervalChange: (minutes: number) => void
  lastDrinkDate: string | null
}

const INTERVAL_OPTIONS = [15, 30, 45, 60, 90, 120]

export default function ReminderTimer({ intervalMinutes, onIntervalChange, lastDrinkDate }: Props) {
  const [timeLeft, setTimeLeft] = useState<number>(0)
  const [isRinging, setIsRinging] = useState(false)
  const [notifPermission, setNotifPermission] = useState<NotificationPermission>('default')
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if ('Notification' in window) {
      setNotifPermission(Notification.permission)
    }
  }, [])

  useEffect(() => {
    function tick() {
      if (!lastDrinkDate) {
        setTimeLeft(intervalMinutes * 60)
        return
      }
      const elapsed = (Date.now() - new Date(lastDrinkDate).getTime()) / 1000
      const remaining = Math.max(0, intervalMinutes * 60 - elapsed)
      setTimeLeft(remaining)

      if (remaining === 0 && !isRinging) {
        setIsRinging(true)
        if (notifPermission === 'granted') {
          new Notification('HydroQuest', {
            body: "Time to drink water! Stay hydrated and earn XP! 💧",
            icon: '/droplet.svg',
          })
        }
        setTimeout(() => setIsRinging(false), 3000)
      }
    }

    tick()
    intervalRef.current = setInterval(tick, 1000)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [intervalMinutes, lastDrinkDate, isRinging, notifPermission])

  async function requestPermission() {
    if ('Notification' in window) {
      const perm = await Notification.requestPermission()
      setNotifPermission(perm)
    }
  }

  const minutes = Math.floor(timeLeft / 60)
  const seconds = Math.floor(timeLeft % 60)
  const progress = lastDrinkDate
    ? Math.min(1, (Date.now() - new Date(lastDrinkDate).getTime()) / (intervalMinutes * 60 * 1000))
    : 0

  return (
    <div className="glass rounded-2xl p-4 w-full">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-white flex items-center gap-2">
          <AnimatePresence>
            {isRinging ? (
              <motion.span
                key="ringing"
                className="shake"
                animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
              >
                🔔
              </motion.span>
            ) : (
              <span key="bell">🔔</span>
            )}
          </AnimatePresence>
          Next Reminder
        </h3>
        {notifPermission !== 'granted' && (
          <button
            onClick={requestPermission}
            className="text-xs text-water-400 hover:text-water-300 underline"
          >
            Enable notifications
          </button>
        )}
      </div>

      {/* Countdown */}
      <AnimatePresence>
        {isRinging ? (
          <motion.div
            className="text-center text-yellow-400 font-bold text-lg mb-3"
            initial={{ scale: 0 }}
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 0.5 }}
          >
            🚰 Drink water now!
          </motion.div>
        ) : (
          <div className="text-center mb-3">
            <span className="text-2xl font-mono font-bold text-white tabular-nums">
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </span>
          </div>
        )}
      </AnimatePresence>

      {/* Progress arc */}
      <div className="h-2 bg-slate-800 rounded-full overflow-hidden mb-3">
        <motion.div
          className="h-full bg-gradient-to-r from-water-600 to-water-400 rounded-full"
          animate={{ width: `${progress * 100}%` }}
          transition={{ ease: 'linear', duration: 0.5 }}
        />
      </div>

      {/* Interval selector */}
      <div className="flex gap-1.5 flex-wrap">
        {INTERVAL_OPTIONS.map(m => (
          <button
            key={m}
            onClick={() => onIntervalChange(m)}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
              intervalMinutes === m
                ? 'bg-water-500 text-white'
                : 'glass text-slate-400 hover:text-white'
            }`}
          >
            {m < 60 ? `${m}m` : `${m / 60}h`}
          </button>
        ))}
      </div>
    </div>
  )
}
