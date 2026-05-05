import { useState, useEffect } from 'react'

export interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  unlocked: boolean
  unlockedAt?: string
}

export interface LogEntry {
  id: string
  amount: number
  timestamp: string
  xpGained: number
}

export interface GameState {
  // Profile
  playerName: string
  level: number
  xp: number
  xpToNextLevel: number
  totalXp: number

  // Daily tracking
  dailyGoalMl: number
  todayIntakeMl: number
  streak: number
  lastDrinkDate: string | null

  // History
  log: LogEntry[]

  // Achievements
  achievements: Achievement[]

  // Settings
  reminderIntervalMinutes: number
  cupSizeMl: number

  // Stats
  totalWaterDrank: number
  totalDaysCompleted: number
}

const ACHIEVEMENTS: Achievement[] = [
  { id: 'first_drop', name: 'First Drop', description: 'Log your first drink of water', icon: '💧', unlocked: false },
  { id: 'daily_hero', name: 'Daily Hero', description: 'Complete your daily goal', icon: '🏆', unlocked: false },
  { id: 'streak_3', name: 'On a Roll', description: 'Maintain a 3-day streak', icon: '🔥', unlocked: false },
  { id: 'streak_7', name: 'Week Warrior', description: 'Maintain a 7-day streak', icon: '⚡', unlocked: false },
  { id: 'streak_30', name: 'Hydration Master', description: 'Maintain a 30-day streak', icon: '👑', unlocked: false },
  { id: 'level_5', name: 'Apprentice Hydrator', description: 'Reach level 5', icon: '🌊', unlocked: false },
  { id: 'level_10', name: 'Water Wizard', description: 'Reach level 10', icon: '🧙', unlocked: false },
  { id: 'total_10L', name: 'Litre Legend', description: 'Drink 10 litres total', icon: '🪣', unlocked: false },
  { id: 'total_100L', name: 'Ocean Drinker', description: 'Drink 100 litres total', icon: '🌊', unlocked: false },
  { id: 'early_bird', name: 'Early Bird', description: 'Log water before 8am', icon: '🌅', unlocked: false },
  { id: 'night_owl', name: 'Night Owl', description: 'Log water after 10pm', icon: '🦉', unlocked: false },
  { id: 'overachiever', name: 'Overachiever', description: 'Drink 150% of your daily goal', icon: '🚀', unlocked: false },
]

const DEFAULT_STATE: GameState = {
  playerName: 'Hydro Hero',
  level: 1,
  xp: 0,
  xpToNextLevel: 100,
  totalXp: 0,
  dailyGoalMl: 2000,
  todayIntakeMl: 0,
  streak: 0,
  lastDrinkDate: null,
  log: [],
  achievements: ACHIEVEMENTS,
  reminderIntervalMinutes: 60,
  cupSizeMl: 250,
  totalWaterDrank: 0,
  totalDaysCompleted: 0,
}

function getXpForLevel(level: number): number {
  return Math.floor(100 * Math.pow(1.3, level - 1))
}

function getTodayKey(): string {
  return new Date().toISOString().split('T')[0]
}

function loadState(): GameState {
  try {
    const raw = localStorage.getItem('hydroquest-state')
    if (!raw) return DEFAULT_STATE
    const saved = JSON.parse(raw) as GameState
    // Reset daily intake if it's a new day
    const today = getTodayKey()
    if (saved.lastDrinkDate && saved.lastDrinkDate.split('T')[0] !== today) {
      // Check if yesterday we hit our goal for streak logic
      const wasYesterday = isYesterday(saved.lastDrinkDate)
      if (!wasYesterday) {
        saved.streak = 0
      }
      saved.todayIntakeMl = 0
      saved.log = saved.log.filter(e => e.timestamp.split('T')[0] === today)
    }
    return saved
  } catch {
    return DEFAULT_STATE
  }
}

function isYesterday(dateStr: string): boolean {
  const date = new Date(dateStr)
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  return date.toISOString().split('T')[0] === yesterday.toISOString().split('T')[0]
}

export interface NewlyUnlocked {
  achievements: Achievement[]
  levelUp: boolean
  newLevel: number
}

export function useGameStore() {
  const [state, setState] = useState<GameState>(loadState)
  const [newlyUnlocked, setNewlyUnlocked] = useState<NewlyUnlocked | null>(null)

  useEffect(() => {
    localStorage.setItem('hydroquest-state', JSON.stringify(state))
  }, [state])

  function logWater(amountMl: number) {
    setState(prev => {
      const today = getTodayKey()
      const now = new Date().toISOString()
      const hour = new Date().getHours()

      let xpGained = Math.floor(amountMl / 10) // 1 XP per 10ml

      // Bonus XP for hitting daily goal
      const newIntake = prev.todayIntakeMl + amountMl
      const hitGoal = newIntake >= prev.dailyGoalMl && prev.todayIntakeMl < prev.dailyGoalMl
      if (hitGoal) xpGained += 50

      // Calculate new XP and level
      let newXp = prev.xp + xpGained
      let newLevel = prev.level
      let newXpToNext = prev.xpToNextLevel
      let didLevelUp = false

      while (newXp >= newXpToNext) {
        newXp -= newXpToNext
        newLevel++
        newXpToNext = getXpForLevel(newLevel)
        didLevelUp = true
      }

      // Streak logic
      let newStreak = prev.streak
      const lastDate = prev.lastDrinkDate ? prev.lastDrinkDate.split('T')[0] : null
      if (lastDate !== today) {
        if (lastDate && isYesterday(prev.lastDrinkDate!)) {
          newStreak++
        } else if (!lastDate) {
          newStreak = 1
        } else {
          newStreak = 1 // streak broken
        }
      }

      const newTotalWater = prev.totalWaterDrank + amountMl
      const newTotalDays = hitGoal ? prev.totalDaysCompleted + 1 : prev.totalDaysCompleted

      const entry: LogEntry = {
        id: crypto.randomUUID(),
        amount: amountMl,
        timestamp: now,
        xpGained,
      }

      // Check achievements
      const updatedAchievements = prev.achievements.map(a => {
        if (a.unlocked) return a
        let unlock = false
        switch (a.id) {
          case 'first_drop': unlock = true; break
          case 'daily_hero': unlock = hitGoal; break
          case 'streak_3': unlock = newStreak >= 3; break
          case 'streak_7': unlock = newStreak >= 7; break
          case 'streak_30': unlock = newStreak >= 30; break
          case 'level_5': unlock = newLevel >= 5; break
          case 'level_10': unlock = newLevel >= 10; break
          case 'total_10L': unlock = newTotalWater >= 10000; break
          case 'total_100L': unlock = newTotalWater >= 100000; break
          case 'early_bird': unlock = hour < 8; break
          case 'night_owl': unlock = hour >= 22; break
          case 'overachiever': unlock = newIntake >= prev.dailyGoalMl * 1.5; break
        }
        return unlock ? { ...a, unlocked: true, unlockedAt: now } : a
      })

      const freshUnlocks = updatedAchievements.filter(
        (a, i) => a.unlocked && !prev.achievements[i].unlocked
      )

      if (freshUnlocks.length > 0 || didLevelUp) {
        setNewlyUnlocked({
          achievements: freshUnlocks,
          levelUp: didLevelUp,
          newLevel,
        })
      }

      return {
        ...prev,
        todayIntakeMl: newIntake,
        xp: newXp,
        xpToNextLevel: newXpToNext,
        level: newLevel,
        totalXp: prev.totalXp + xpGained,
        lastDrinkDate: now,
        streak: newStreak,
        log: [entry, ...prev.log].slice(0, 100),
        achievements: updatedAchievements,
        totalWaterDrank: newTotalWater,
        totalDaysCompleted: newTotalDays,
      }
    })
  }

  function setGoal(ml: number) {
    setState(prev => ({ ...prev, dailyGoalMl: ml }))
  }

  function setCupSize(ml: number) {
    setState(prev => ({ ...prev, cupSizeMl: ml }))
  }

  function setReminderInterval(minutes: number) {
    setState(prev => ({ ...prev, reminderIntervalMinutes: minutes }))
  }

  function setPlayerName(name: string) {
    setState(prev => ({ ...prev, playerName: name }))
  }

  function clearNotification() {
    setNewlyUnlocked(null)
  }

  function resetDay() {
    setState(prev => ({ ...prev, todayIntakeMl: 0, log: [] }))
  }

  return {
    state,
    logWater,
    setGoal,
    setCupSize,
    setReminderInterval,
    setPlayerName,
    newlyUnlocked,
    clearNotification,
    resetDay,
  }
}
