import { useEffect, useMemo, useState } from 'react'
import { Timer } from 'lucide-react'

function getRemainingTime(targetDate) {
  const target = new Date(targetDate)
  const now = new Date()
  const diffMs = target - now
  if (Number.isNaN(target.getTime()) || diffMs <= 0) {
    return { days: 0, hours: 0, mins: 0, secs: 0 }
  }
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24)
  const mins = Math.floor((diffMs / (1000 * 60)) % 60)
  const secs = Math.floor((diffMs / 1000) % 60)
  return { days, hours, mins, secs }
}

function CountdownCard({ examDate, setExamDate }) {
  const [remaining, setRemaining] = useState(() => getRemainingTime(examDate))

  useEffect(() => {
    setRemaining(getRemainingTime(examDate))
    const id = setInterval(() => setRemaining(getRemainingTime(examDate)), 1000)
    return () => clearInterval(id)
  }, [examDate])

  const display = useMemo(
    () => `${remaining.days}d ${remaining.hours}h ${remaining.mins}m ${remaining.secs}s`,
    [remaining],
  )

  return (
    <div className="glass-card">
      <div className="mb-3 flex items-center gap-2">
        <Timer size={18} className="text-brand-600 dark:text-brand-300" />
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">INICET Countdown</h2>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          Exam Date
          <input
            type="date"
            value={examDate}
            onChange={(event) => setExamDate(event.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
          />
        </label>
        <div className="rounded-xl border border-brand-200 bg-brand-50 p-3 dark:border-brand-900 dark:bg-brand-900/20">
          <p className="text-sm text-brand-700 dark:text-brand-300">Time Remaining</p>
          <p className="text-xl font-bold text-brand-800 dark:text-brand-200">{display}</p>
        </div>
      </div>
    </div>
  )
}

export default CountdownCard

