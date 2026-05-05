interface Props {
  streak: number
  totalWaterDrank: number
  totalDaysCompleted: number
  todayIntakeMl: number
  dailyGoalMl: number
}

export default function StatsBar({ streak, totalWaterDrank, totalDaysCompleted, todayIntakeMl, dailyGoalMl }: Props) {
  const remaining = Math.max(0, dailyGoalMl - todayIntakeMl)

  const stats = [
    { label: 'Streak', value: `${streak}🔥`, sub: 'days' },
    { label: 'Today', value: `${(todayIntakeMl / 1000).toFixed(1)}L`, sub: `${remaining}ml left` },
    { label: 'Total', value: `${(totalWaterDrank / 1000).toFixed(1)}L`, sub: 'all time' },
    { label: 'Goals Met', value: totalDaysCompleted, sub: 'days' },
  ]

  return (
    <div className="grid grid-cols-4 gap-2 w-full">
      {stats.map(s => (
        <div key={s.label} className="glass rounded-xl p-3 text-center">
          <div className="text-lg font-bold text-white">{s.value}</div>
          <div className="text-xs text-slate-400">{s.label}</div>
          <div className="text-xs text-slate-600">{s.sub}</div>
        </div>
      ))}
    </div>
  )
}
