import { useMemo, useState } from 'react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

function IncorrectRevisionTracker({ onSubmit, data = [], loading }) {
  const today = useMemo(() => new Date().toISOString().split('T')[0], [])
  const [form, setForm] = useState({ date: today, revised_count: '' })

  const handleSubmit = async (event) => {
    event.preventDefault()
    await onSubmit({ date: form.date, revised_count: Number(form.revised_count) })
    setForm((prev) => ({ ...prev, revised_count: '' }))
  }

  return (
    <div className="glass-card">
      <h2 className="mb-3 text-lg font-semibold text-slate-900 dark:text-slate-100">Incorrects Revision Tracker</h2>
      <form className="mb-4 grid grid-cols-1 gap-3 md:grid-cols-3" onSubmit={handleSubmit}>
        <input
          type="date"
          value={form.date}
          max={today}
          onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
          required
        />
        <input
          type="number"
          min="0"
          value={form.revised_count}
          onChange={(e) => setForm((prev) => ({ ...prev, revised_count: e.target.value }))}
          placeholder="Incorrects revised today"
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700 disabled:opacity-70"
        >
          {loading ? 'Saving...' : 'Save Revision Count'}
        </button>
      </form>
      <div className="h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
            <XAxis dataKey="date" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Bar dataKey="revised_count" fill="#f59e0b" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default IncorrectRevisionTracker

