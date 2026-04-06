import { useMemo, useState } from 'react'

function AddPracticeForm({ onSubmit, loading }) {
  const today = useMemo(() => new Date().toISOString().split('T')[0], [])
  const [formData, setFormData] = useState({
    date: today,
    attempted_questions: '',
    correct_questions: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const attempted = Number(formData.attempted_questions || 0)
  const correct = Number(formData.correct_questions || 0)
  const accuracy = attempted > 0 ? ((correct / attempted) * 100).toFixed(2) : '0.00'

  const handleSubmit = async (event) => {
    event.preventDefault()
    await onSubmit({
      ...formData,
      attempted_questions: Number(formData.attempted_questions),
      correct_questions: Number(formData.correct_questions),
    })
    setFormData((prev) => ({ ...prev, attempted_questions: '', correct_questions: '' }))
  }

  return (
    <div className="glass-card">
      <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-slate-100">Add Daily Practice</h2>
      <form className="grid grid-cols-1 gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
        <label className="text-sm font-medium text-slate-600 dark:text-slate-300">
          Date
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            max={today}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none transition focus:border-brand-500 dark:border-slate-700 dark:bg-slate-900"
            required
          />
        </label>
        <label className="text-sm font-medium text-slate-600 dark:text-slate-300">
          Attempted Questions
          <input
            type="number"
            min="1"
            name="attempted_questions"
            value={formData.attempted_questions}
            onChange={handleChange}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none transition focus:border-brand-500 dark:border-slate-700 dark:bg-slate-900"
            required
          />
        </label>
        <label className="text-sm font-medium text-slate-600 dark:text-slate-300">
          Correct Questions
          <input
            type="number"
            min="0"
            name="correct_questions"
            value={formData.correct_questions}
            onChange={handleChange}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none transition focus:border-brand-500 dark:border-slate-700 dark:bg-slate-900"
            required
          />
        </label>
        <div className="flex flex-col justify-end rounded-xl border border-brand-100 bg-brand-50/70 p-3 dark:border-brand-900 dark:bg-brand-900/20">
          <p className="text-sm text-brand-700 dark:text-brand-300">Accuracy (Auto-calculated)</p>
          <p className="text-2xl font-bold text-brand-800 dark:text-brand-200">{accuracy}%</p>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="md:col-span-2 rounded-xl bg-brand-600 px-4 py-3 font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? 'Saving...' : 'Save Practice Entry'}
        </button>
      </form>
    </div>
  )
}

export default AddPracticeForm

