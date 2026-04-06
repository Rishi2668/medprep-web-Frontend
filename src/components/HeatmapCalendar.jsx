import CalendarHeatmap from 'react-calendar-heatmap'
import 'react-calendar-heatmap/dist/styles.css'

function getClassForValue(value) {
  if (!value || value.count === 0) return 'color-empty'
  if (value.count <= 50) return 'color-scale-1'
  if (value.count <= 150) return 'color-scale-2'
  return 'color-scale-3'
}

function HeatmapCalendar({ heatmapData = [], submissions = 0, activeDays = 0 }) {
  const endDate = new Date()
  const startDate = new Date()
  startDate.setDate(endDate.getDate() - 364)

  return (
    <div className="glass-card heatmap-wrapper overflow-x-auto">
      <h2 className="mb-1 text-lg font-semibold text-slate-900 dark:text-slate-100">Activity Heatmap</h2>
      <p className="mb-1 text-sm font-semibold text-slate-700 dark:text-slate-200">
        {submissions} submissions in the past one year
      </p>
      <p className="mb-4 text-sm font-semibold text-slate-700 dark:text-slate-200">Total active days: {activeDays}</p>

      <CalendarHeatmap
        startDate={startDate}
        endDate={endDate}
        values={heatmapData}
        classForValue={getClassForValue}
        showWeekdayLabels
      />
    </div>
  )
}

export default HeatmapCalendar

