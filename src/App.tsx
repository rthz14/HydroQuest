import { useState } from 'react'
import { motion } from 'framer-motion'
import { useGameStore } from './store/useGameStore'
import WaterBottle from './components/WaterBottle'
import XPBar from './components/XPBar'
import DrinkButton from './components/DrinkButton'
import StatsBar from './components/StatsBar'
import AchievementGrid from './components/AchievementGrid'
import ReminderTimer from './components/ReminderTimer'
import DrinkLog from './components/DrinkLog'
import UnlockModal from './components/UnlockModal'
import SettingsPanel from './components/SettingsPanel'

type Tab = 'home' | 'achievements' | 'log'

export default function App() {
  const {
    state,
    logWater,
    setGoal,
    setCupSize,
    setReminderInterval,
    setPlayerName,
    newlyUnlocked,
    clearNotification,
  } = useGameStore()

  const [tab, setTab] = useState<Tab>('home')

  const progressPct = Math.min(100, (state.todayIntakeMl / state.dailyGoalMl) * 100)
  const isGoalMet = state.todayIntakeMl >= state.dailyGoalMl

  return (
    <div className="min-h-screen flex flex-col items-center pb-8">
      {/* Header */}
      <div className="w-full max-w-md px-4 pt-6 pb-2">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-white text-glow tracking-tight">
              💧 HydroQuest
            </h1>
            <p className="text-slate-400 text-sm">Hey, <span className="text-water-300">{state.playerName}</span>!</p>
          </div>
          {isGoalMet && (
            <motion.div
              className="text-2xl"
              animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              🏆
            </motion.div>
          )}
        </div>
      </div>

      {/* XP Bar */}
      <div className="w-full max-w-md px-4 mb-4">
        <XPBar
          xp={state.xp}
          xpToNextLevel={state.xpToNextLevel}
          level={state.level}
          totalXp={state.totalXp}
        />
      </div>

      {/* Tab Nav */}
      <div className="w-full max-w-md px-4 mb-4">
        <div className="glass rounded-2xl p-1 flex gap-1">
          {(['home', 'achievements', 'log'] as Tab[]).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${
                tab === t
                  ? 'bg-water-500 text-white shadow-lg shadow-water-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {t === 'home' ? '🏠 Home' : t === 'achievements' ? '🏆 Badges' : '📋 Log'}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="w-full max-w-md px-4 space-y-4">
        {tab === 'home' && (
          <>
            {/* Water bottle + drink button */}
            <div className="glass rounded-3xl p-6 flex flex-col items-center gap-4">
              <div className="flex items-center justify-between w-full">
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider">Today's Progress</p>
                  <p className="text-2xl font-bold text-white">
                    {(state.todayIntakeMl / 1000).toFixed(2)}L
                    <span className="text-slate-500 text-sm font-normal"> / {(state.dailyGoalMl / 1000).toFixed(1)}L</span>
                  </p>
                </div>
                {isGoalMet && (
                  <motion.div
                    className="glass-blue rounded-xl px-3 py-2 text-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                  >
                    <div className="text-yellow-400 font-bold text-sm">Goal Met!</div>
                    <div className="text-xs text-slate-400">+50 XP bonus</div>
                  </motion.div>
                )}
              </div>

              <WaterBottle percentage={progressPct} size={180} />

              <DrinkButton cupSizeMl={state.cupSizeMl} onDrink={logWater} />
            </div>

            {/* Stats */}
            <StatsBar
              streak={state.streak}
              totalWaterDrank={state.totalWaterDrank}
              totalDaysCompleted={state.totalDaysCompleted}
              todayIntakeMl={state.todayIntakeMl}
              dailyGoalMl={state.dailyGoalMl}
            />

            {/* Reminder */}
            <ReminderTimer
              intervalMinutes={state.reminderIntervalMinutes}
              onIntervalChange={setReminderInterval}
              lastDrinkDate={state.lastDrinkDate}
            />

            {/* Settings */}
            <SettingsPanel
              playerName={state.playerName}
              dailyGoalMl={state.dailyGoalMl}
              cupSizeMl={state.cupSizeMl}
              onNameChange={setPlayerName}
              onGoalChange={setGoal}
              onCupSizeChange={setCupSize}
            />
          </>
        )}

        {tab === 'achievements' && (
          <div className="glass rounded-3xl p-5">
            <AchievementGrid achievements={state.achievements} />
          </div>
        )}

        {tab === 'log' && (
          <div className="glass rounded-3xl p-5">
            <DrinkLog log={state.log} />
          </div>
        )}
      </div>

      {/* Unlock Modal */}
      <UnlockModal data={newlyUnlocked} onClose={clearNotification} />
    </div>
  )
}
