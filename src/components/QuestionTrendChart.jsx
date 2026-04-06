import { useState } from 'react'
import { Line, LineChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const PERIODS = [
  { key: 'today', label: 'Today' },
  { key: 'week', label: 'Past 1 Week' },
  { key: 'month', label: 'Past 1 Month' },
]

function QuestionTrendChart({ data = [], onPeriodChange }) {
  const [activePeriod, setActivePeriod] = useState('month')

  const selectPeriod = (period) => {
    setActivePeriod(period)
    onPeriodChange(period)
  }

  return (
    <div className="glass-card h-[360px]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Question Trend</h2>
        <div className="flex gap-2">
          {PERIODS.map((period) => (
            <button
              key={period.key}
              type="button"
              onClick={() => selectPeriod(period.key)}
              className={`rounded-full px-3 py-1 text-sm ${
                activePeriod === period.key
                  ? 'bg-brand-600 text-white'
                  : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
              }`}
            >
              {period.label}
            </button>
          ))}
        </div>
      </div>
      <ResponsiveContainer width="100%" height="82%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
          <XAxis dataKey="date" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Line type="monotone" dataKey="questions" stroke="#7c3aed" strokeWidth={2.5} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default QuestionTrendChart

