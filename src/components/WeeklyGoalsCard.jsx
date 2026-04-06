import { useMemo, useState } from 'react'

function ProgressRow({ label, value, progress }) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-sm">
        <span className="text-slate-600 dark:text-slate-300">{label}</span>
        <span className="font-medium text-slate-800 dark:text-slate-100">{value}</span>
      </div>
      <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700">
        <div
          className="h-2 rounded-full bg-brand-600 transition-all"
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>
    </div>
  )
}

function WeeklyGoalsCard({ goalData, onCreateGoal, loading }) {
  const today = useMemo(() => new Date().toISOString().split('T')[0], [])
  const [form, setForm] = useState({
    week_start_date: today,
    questions_target: '',
    mock_score_target: '',
  })

  const handleSubmit = async (event) => {
    event.preventDefault()
    await onCreateGoal({
      week_start_date: form.week_start_date,
      questions_target: Number(form.questions_target),
      mock_score_target: Number(form.mock_score_target),
    })
    setForm((prev) => ({ ...prev, questions_target: '', mock_score_target: '' }))
  }

  return (
    <div className="glass-card">
      <h2 className="mb-3 text-lg font-semibold text-slate-900 dark:text-slate-100">Weekly Goal Settings</h2>
      <form className="mb-4 grid grid-cols-1 gap-3 md:grid-cols-4" onSubmit={handleSubmit}>
        <input
          type="date"
          max={today}
          value={form.week_start_date}
          onChange={(e) => setForm((prev) => ({ ...prev, week_start_date: e.target.value }))}
          className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400"
          required
        />
        <input
          type="number"
          min="1"
          placeholder="Weekly question target"
          value={form.questions_target}
          onChange={(e) => setForm((prev) => ({ ...prev, questions_target: e.target.value }))}
          className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400"
          required
        />
        <input
          type="number"
          min="1"
          max="100"
          placeholder="Mock score target %"
          value={form.mock_score_target}
          onChange={(e) => setForm((prev) => ({ ...prev, mock_score_target: e.target.value }))}
          className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-slate-800 px-4 py-2 font-semibold text-white dark:bg-slate-200 dark:text-slate-900"
        >
          {loading ? 'Saving...' : 'Set Weekly Goal'}
        </button>
      </form>

      {!goalData ? (
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">No current weekly goal set for this week.</p>
      ) : (
        <div className="space-y-3">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            Week: {goalData.week_start_date} to {goalData.week_end_date}
          </p>
          <ProgressRow
            label="Questions Progress"
            value={`${goalData.questions_done}/${goalData.questions_target}`}
            progress={goalData.questions_progress}
          />
          <ProgressRow
            label="Mock Score Progress"
            value={`${goalData.mock_average}% / ${goalData.mock_score_target}%`}
            progress={goalData.mock_progress}
          />
          {goalData.alerts?.length ? (
            <div className="rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:border-amber-600 dark:bg-amber-950/40 dark:text-amber-200">
              {goalData.alerts.join(' ')}
            </div>
          ) : (
            <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-sm text-emerald-800 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-200">
              Great pace this week. Keep going!
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default WeeklyGoalsCard

