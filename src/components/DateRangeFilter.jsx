function DateRangeFilter({ range, setRange, onApply }) {
  const today = new Date().toISOString().split('T')[0]
  return (
    <div className="glass-card">
      <h2 className="mb-3 text-lg font-semibold text-slate-900 dark:text-slate-100">Filter By Date Range</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <label className="text-sm text-slate-600 dark:text-slate-300">
          Start Date
          <input
            type="date"
            value={range.startDate}
            onChange={(e) => setRange((prev) => ({ ...prev, startDate: e.target.value }))}
            max={today}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
          />
        </label>
        <label className="text-sm text-slate-600 dark:text-slate-300">
          End Date
          <input
            type="date"
            value={range.endDate}
            onChange={(e) => setRange((prev) => ({ ...prev, endDate: e.target.value }))}
            max={today}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
          />
        </label>
        <button
          type="button"
          onClick={onApply}
          className="self-end rounded-xl bg-slate-800 px-4 py-2 font-medium text-white dark:bg-slate-200 dark:text-slate-900"
        >
          Apply Range
        </button>
      </div>
    </div>
  )
}

export default DateRangeFilter

