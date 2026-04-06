import { useEffect, useMemo, useRef, useState } from 'react'

function DailyReminderSettings() {
  const [enabled, setEnabled] = useState(() => localStorage.getItem('daily_reminder_enabled') === 'true')
  const [time, setTime] = useState(() => localStorage.getItem('daily_reminder_time') || '20:00')
  const timeoutRef = useRef(null)

  const nextReminderText = useMemo(() => {
    const [h, m] = time.split(':').map(Number)
    const now = new Date()
    const next = new Date()
    next.setHours(h, m, 0, 0)
    if (next <= now) {
      next.setDate(next.getDate() + 1)
    }
    return next.toLocaleString()
  }, [time])

  const scheduleReminder = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    if (!enabled) return
    const [h, m] = time.split(':').map(Number)
    const now = new Date()
    const next = new Date()
    next.setHours(h, m, 0, 0)
    if (next <= now) next.setDate(next.getDate() + 1)
    const delay = next.getTime() - now.getTime()

    timeoutRef.current = setTimeout(() => {
      if (Notification.permission === 'granted') {
        new Notification('INICET Daily Practice Reminder', {
          body: 'Time to solve questions and keep your streak alive!',
        })
      } else {
        window.alert('INICET reminder: Time to solve questions and keep your streak alive!')
      }
      scheduleReminder()
    }, delay)
  }

  useEffect(() => {
    localStorage.setItem('daily_reminder_enabled', String(enabled))
    localStorage.setItem('daily_reminder_time', time)
    scheduleReminder()
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [enabled, time])

  const requestPermission = async () => {
    if (!('Notification' in window)) {
      window.alert('This browser does not support notifications.')
      return
    }
    await Notification.requestPermission()
  }

  return (
    <div className="glass-card">
      <h2 className="mb-3 text-lg font-semibold text-slate-900 dark:text-slate-100">
        Daily Reminder (Fixed Time)
      </h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
        <label className="flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
          <input
            type="checkbox"
            checked={enabled}
            onChange={(e) => setEnabled(e.target.checked)}
            className="h-4 w-4"
          />
          Enable reminder
        </label>
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
        />
        <button
          type="button"
          onClick={requestPermission}
          className="rounded-xl bg-slate-800 px-3 py-2 text-sm font-medium text-white dark:bg-slate-200 dark:text-slate-900"
        >
          Allow Notifications
        </button>
        <p className="text-xs font-medium text-slate-700 dark:text-slate-200">Next: {nextReminderText}</p>
      </div>
    </div>
  )
}

export default DailyReminderSettings

