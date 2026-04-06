import { useState } from 'react'
import { ComposedChart, Bar, Area, Line, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from 'recharts'
import { format, parseISO } from 'date-fns'

const TABS = [
  { key: 'progress', label: 'Progress' },
  { key: 'trends', label: 'Trends' },
]

function ProgressTrendChart({ data = [] }) {
  const [activeTab, setActiveTab] = useState('progress')
  const maxCumulative = Math.max(...data.map((item) => item.cumulative_questions || 0), 1)
  const chartData = data.map((item) => ({
    ...item,
    shortDate: item.date ? format(parseISO(item.date), 'dd MMM') : item.date,
    progress_pct: Number((((item.cumulative_questions || 0) / maxCumulative) * 100).toFixed(2)),
  }))

  return (
    <div className="glass-card h-[420px]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Progress & Trends</h2>
        <div className="rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`rounded-lg px-3 py-1.5 text-sm transition ${
                activeTab === tab.key
                  ? 'bg-white font-semibold text-slate-900 shadow dark:bg-slate-700 dark:text-slate-100'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height="84%">
        <ComposedChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
          <XAxis dataKey="shortDate" tick={{ fontSize: 11 }} />
          <YAxis yAxisId="left" tick={{ fontSize: 12 }} />
          <YAxis yAxisId="right" orientation="right" domain={[0, 100]} tick={{ fontSize: 12 }} />
          <Tooltip labelFormatter={(label) => `Date: ${label}`} />
          <Legend />

          {activeTab === 'progress' ? (
            <>
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="cumulative_questions"
                stroke="#f59e0b"
                fill="#fde68a"
                fillOpacity={0.45}
                name="Progress Questions"
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="accuracy"
                stroke="#7c3aed"
                strokeWidth={2.2}
                dot={false}
                name="Accuracy %"
              />
            </>
          ) : (
            <>
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="daily_questions"
                stroke="#bfdbfe"
                strokeWidth={2}
                dot={{ r: 2, fill: '#dbeafe', stroke: '#bfdbfe' }}
                activeDot={{ r: 4 }}
                name="Avg. Questions"
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="accuracy"
                stroke="#8b5cf6"
                strokeWidth={2.2}
                dot={{ r: 2 }}
                activeDot={{ r: 4 }}
                name="Accuracy %"
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="progress_pct"
                stroke="#f59e0b"
                strokeWidth={2.2}
                dot={{ r: 2 }}
                activeDot={{ r: 4 }}
                name="Progress %"
              />
            </>
          )}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}

export default ProgressTrendChart

