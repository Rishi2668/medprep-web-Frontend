import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { format, parseISO } from 'date-fns'

function ExamMarksBarChart({ data = [] }) {
  const chartData = data.map((item) => ({
    ...item,
    shortDate: item.date ? format(parseISO(item.date), 'dd MMM') : item.date,
  }))

  return (
    <div className="glass-card h-[340px]">
      <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-slate-100">Exam Marks (%)</h2>
      <ResponsiveContainer width="100%" height="85%">
        <BarChart data={chartData} margin={{ left: 10, right: 24, top: 8, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
          <XAxis dataKey="shortDate" tick={{ fontSize: 12 }} />
          <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
          <Tooltip
            labelFormatter={(label) => `Date: ${label}`}
            formatter={(value) => [`${value}%`, 'Score']}
          />
          <ReferenceLine y={60} stroke="#f59e0b" strokeDasharray="5 5" />
          <Bar dataKey="percentage" barSize={34} radius={[8, 8, 0, 0]}>
            {chartData.map((entry) => (
              <Cell key={entry.date} fill={entry.percentage >= 60 ? '#2f9f66' : '#0ea5e9'} />
            ))}
            <LabelList dataKey="percentage" position="top" formatter={(value) => `${value}%`} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default ExamMarksBarChart

