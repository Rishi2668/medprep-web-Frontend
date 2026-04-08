function QuestionTargetBar({ todaysQuestions, target = 200 }) {
  const normalized = Math.max(0, Math.min(100, (todaysQuestions / target) * 100))
  const left = Math.max(0, target - todaysQuestions)

  return (
    <div className="glass-card">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Daily Target Progress</h2>
        <span className="text-sm font-semibold text-slate-700 dark:text-slate-100">
          {todaysQuestions}/{target}
        </span>
      </div>
      <div className="h-3 w-full rounded-full bg-slate-200 dark:bg-slate-700">
        <div
          className="h-3 rounded-full bg-gradient-to-r from-brand-400 to-brand-700 transition-all duration-500"
          style={{ width: `${normalized}%` }}
        />
      </div>
      <p className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
        {left === 0 ? 'Great! Daily target completed.' : `${left} questions left to hit your daily target.`}
      </p>
    </div>
  )
}

export default QuestionTargetBar

