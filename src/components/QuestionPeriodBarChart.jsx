import { Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

function QuestionPeriodBarChart({ data = [] }) {
  return (
    <div className="glass-card h-[340px]">
      <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-slate-100">
        Questions Solved: Today vs Week vs Month
      </h2>
      <ResponsiveContainer width="100%" height="85%">
        <BarChart data={data} layout="vertical" margin={{ top: 8, right: 32, left: 16, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
          <XAxis type="number" tick={{ fontSize: 12 }} />
          <YAxis type="category" dataKey="period" tick={{ fontSize: 12 }} width={100} />
          <Tooltip formatter={(value) => [value, 'Questions']} />
          <Bar dataKey="questions" fill="#0ea5e9" radius={[0, 8, 8, 0]} barSize={28}>
            <LabelList dataKey="questions" position="right" />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default QuestionPeriodBarChart

