import { Flame, Activity, Trophy, Target, ListChecks, CircleCheck } from 'lucide-react'

const cardConfig = [
  { key: 'total_questions_solved', title: 'Total Questions', icon: ListChecks },
  { key: 'total_correct_questions', title: 'Correct Questions', icon: CircleCheck },
  { key: 'todays_questions', title: "Today's Questions", icon: ListChecks },
  { key: 'total_active_days', title: 'Active Days', icon: Activity },
  { key: 'current_streak', title: 'Current Streak', icon: Flame },
  { key: 'max_streak', title: 'Max Streak', icon: Trophy },
  { key: 'average_accuracy', title: 'Average Accuracy', icon: Target, suffix: '%' },
]

function DashboardCards({ stats }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {cardConfig.map((card) => {
        const Icon = card.icon
        const isGreenCard =
          card.key === 'total_active_days' || card.key === 'current_streak' || card.key === 'max_streak'
        const value =
          card.key === 'average_accuracy'
            ? Number(stats?.[card.key] || 0).toFixed(2)
            : stats?.[card.key] || 0
        return (
          <div key={card.key} className="glass-card relative overflow-hidden">
            <div
              className={`pointer-events-none absolute inset-x-0 top-0 h-1 ${
                isGreenCard
                  ? 'bg-gradient-to-r from-emerald-400 via-green-500 to-emerald-600'
                  : 'bg-gradient-to-r from-brand-400 via-emerald-400 to-cyan-400'
              }`}
            />
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{card.title}</p>
              <span
                className={`rounded-xl p-2 ${
                  isGreenCard ? 'bg-emerald-50 dark:bg-emerald-900/30' : 'bg-brand-50 dark:bg-brand-900/30'
                }`}
              >
                <Icon
                  size={16}
                  className={isGreenCard ? 'text-emerald-600 dark:text-emerald-300' : 'text-brand-600 dark:text-brand-300'}
                />
              </span>
            </div>
            <p
              className={`text-3xl font-extrabold tracking-tight transition ${
                isGreenCard ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-800 dark:text-slate-100'
              }`}
            >
              {value}
              {card.suffix || ''}
            </p>
          </div>
        )
      })}
    </div>
  )
}

export default DashboardCards

