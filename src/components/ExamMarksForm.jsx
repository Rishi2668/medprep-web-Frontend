import { useMemo, useState } from 'react'

function ExamMarksForm({ onSubmit, loading }) {
  const today = useMemo(() => new Date().toISOString().split('T')[0], [])
  const [form, setForm] = useState({ date: today, marks_obtained: '', total_marks: '' })

  const handleSubmit = async (event) => {
    event.preventDefault()
    await onSubmit({
      date: form.date,
      marks_obtained: Number(form.marks_obtained),
      total_marks: Number(form.total_marks),
    })
    setForm((prev) => ({ ...prev, marks_obtained: '', total_marks: '' }))
  }

  return (
    <div className="glass-card">
      <h2 className="mb-3 text-lg font-semibold text-slate-900 dark:text-slate-100">Add Exam Marks</h2>
      <form className="grid grid-cols-1 gap-3 md:grid-cols-3" onSubmit={handleSubmit}>
        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
          max={today}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
          required
        />
        <input
          type="number"
          min="0"
          value={form.marks_obtained}
          onChange={(e) => setForm((prev) => ({ ...prev, marks_obtained: e.target.value }))}
          placeholder="Marks Obtained"
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
          required
        />
        <input
          type="number"
          min="1"
          value={form.total_marks}
          onChange={(e) => setForm((prev) => ({ ...prev, total_marks: e.target.value }))}
          placeholder="Total Marks"
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="md:col-span-3 rounded-xl bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700 disabled:opacity-70"
        >
          {loading ? 'Saving...' : 'Save Exam Marks'}
        </button>
      </form>
    </div>
  )
}

export default ExamMarksForm

