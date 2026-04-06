import { Sparkles } from 'lucide-react'

function MotivationQuote({ quote }) {
  if (!quote) return null

  return (
    <div className="glass-card animate-pulse-slow border-2 border-amber-300 bg-gradient-to-r from-amber-50 via-rose-50 to-brand-100 dark:border-amber-500 dark:from-slate-900 dark:via-slate-800 dark:to-brand-950">
      <div className="mb-2 flex items-center gap-2 text-brand-700 dark:text-brand-300">
        <Sparkles size={17} />
        <p className="font-semibold uppercase tracking-wide">Daily Motivation</p>
      </div>
      <p className="text-xl font-extrabold italic text-slate-800 dark:text-slate-100">"{quote}"</p>
    </div>
  )
}

export default MotivationQuote

