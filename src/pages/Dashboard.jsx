import { useEffect, useMemo, useState } from 'react'
import { X } from 'lucide-react'
import AddPracticeForm from '../components/AddPracticeForm'
import DashboardCards from '../components/DashboardCards'
import HeatmapCalendar from '../components/HeatmapCalendar'
import AccuracyChart from '../components/AccuracyChart'
import MotivationQuote from '../components/MotivationQuote'
import ThemeToggle from '../components/ThemeToggle'
import DateRangeFilter from '../components/DateRangeFilter'
import CountdownCard from '../components/CountdownCard'
import QuestionTargetBar from '../components/QuestionTargetBar'
import ExamMarksForm from '../components/ExamMarksForm'
import ExamMarksBarChart from '../components/ExamMarksBarChart'
import QuestionPeriodBarChart from '../components/QuestionPeriodBarChart'
import QuestionTrendChart from '../components/QuestionTrendChart'
import ProgressTrendChart from '../components/ProgressTrendChart'
import DailyReminderSettings from '../components/DailyReminderSettings'
import IncorrectRevisionTracker from '../components/IncorrectRevisionTracker'
import {
  createIncorrectRevision,
  createExamMark,
  createPracticeSession,
  getAccuracyTrend,
  getExamMarks,
  getHeatmap,
  getIncorrectRevisions,
  getProgressTrend,
  getQuestionPeriods,
  getQuestionTrend,
  getStats,
} from '../services/api'

const QUOTES = [
  'Consistency beats intensity.',
  'Small daily progress creates massive success.',
  "Your future rank depends on today's discipline.",
  'Every question solved brings you closer to your dream seat.',
  'Do it tired. Do it bored. Do it anyway.',
  'Revision today saves rank tomorrow.',
  'One more block of questions — one step closer to INICET.',
  'Discipline on boring days wins on exam day.',
]

function pickNextMotivationQuote(current) {
  if (QUOTES.length <= 1) return QUOTES[0]
  let next = QUOTES[Math.floor(Math.random() * QUOTES.length)]
  let guard = 0
  while (next === current && guard < 30) {
    next = QUOTES[Math.floor(Math.random() * QUOTES.length)]
    guard += 1
  }
  return next
}

function Dashboard({ onLogout, user }) {
  const [stats, setStats] = useState({})
  const [heatmap, setHeatmap] = useState([])
  const [trend, setTrend] = useState([])
  const [examMarks, setExamMarks] = useState([])
  const [questionPeriods, setQuestionPeriods] = useState([])
  const [questionTrend, setQuestionTrend] = useState([])
  const [progressTrend, setProgressTrend] = useState([])
  const [incorrectRevisions, setIncorrectRevisions] = useState([])
  const [quote, setQuote] = useState(() => QUOTES[Math.floor(Math.random() * QUOTES.length)])
  const [loading, setLoading] = useState(false)
  const [examLoading, setExamLoading] = useState(false)
  const [revisionLoading, setRevisionLoading] = useState(false)
  const [error, setError] = useState('')
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')
  const [examDate, setExamDate] = useState(() => localStorage.getItem('inicet_exam_date') || '2026-05-17')
  const [range, setRange] = useState({ startDate: '', endDate: '' })
  const [appliedRange, setAppliedRange] = useState({ startDate: '', endDate: '' })

  const submissions = useMemo(() => heatmap.reduce((sum, item) => sum + item.count, 0), [heatmap])
  const rangeParams = useMemo(
    () => ({
      start_date: appliedRange.startDate || undefined,
      end_date: appliedRange.endDate || undefined,
    }),
    [appliedRange.endDate, appliedRange.startDate],
  )

  const loadAllData = async (period = 'month') => {
    try {
      const [statsRes, heatmapRes, trendRes, marksRes, periodsRes, questionTrendRes, progressTrendRes] = await Promise.all([
        getStats(rangeParams),
        getHeatmap(),
        getAccuracyTrend(rangeParams),
        getExamMarks(rangeParams),
        getQuestionPeriods(),
        getQuestionTrend(period),
        getProgressTrend(rangeParams),
      ])
      const revisionsRes = await getIncorrectRevisions(rangeParams)
      setStats(statsRes.data)
      setHeatmap(heatmapRes.data.activity || [])
      setTrend(trendRes.data.trend || [])
      setExamMarks(marksRes.data.marks || [])
      setQuestionPeriods(periodsRes.data.periods || [])
      setQuestionTrend(questionTrendRes.data.trend || [])
      setProgressTrend(progressTrendRes.data.trend || [])
      setIncorrectRevisions(revisionsRes.data.revisions || [])
      setError('')
    } catch {
      setError('Could not connect to backend. Please start FastAPI server.')
    }
  }

  useEffect(() => {
    loadAllData()
  }, [rangeParams])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])
  useEffect(() => {
    localStorage.setItem('inicet_exam_date', examDate)
  }, [examDate])

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))

  const handleAddPractice = async (payload) => {
    setLoading(true)
    try {
      await createPracticeSession(payload)
      await loadAllData()
      setQuote((current) => pickNextMotivationQuote(current))
      setError('')
    } catch (err) {
      setError(err.response?.data?.detail || 'Unable to save entry.')
    } finally {
      setLoading(false)
    }
  }

  const handleAddExamMark = async (payload) => {
    setExamLoading(true)
    try {
      await createExamMark(payload)
      await loadAllData()
      setQuote((current) => pickNextMotivationQuote(current))
      setError('')
    } catch (err) {
      setError(err.response?.data?.detail || 'Unable to save exam marks.')
    } finally {
      setExamLoading(false)
    }
  }

  const handleQuestionPeriodChange = async (period) => {
    try {
      const result = await getQuestionTrend(period)
      setQuestionTrend(result.data.trend || [])
    } catch {
      setError('Unable to refresh question trend.')
    }
  }

  const handleAddIncorrectRevision = async (payload) => {
    setRevisionLoading(true)
    try {
      await createIncorrectRevision(payload)
      await loadAllData()
      setQuote((current) => pickNextMotivationQuote(current))
      setError('')
    } catch (err) {
      setError(err.response?.data?.detail || 'Unable to save incorrect revisions.')
    } finally {
      setRevisionLoading(false)
    }
  }

  const handleApplyRange = () => {
    setAppliedRange({ ...range })
  }

  const handleClearRange = () => {
    setRange({ startDate: '', endDate: '' })
    setAppliedRange({ startDate: '', endDate: '' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-emerald-50/70 to-cyan-50/40 p-4 transition-colors dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 sm:p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
              NEET PG Daily Question Tracker
            </h1>
            <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-200">
              {user?.name ? `Welcome, ${user.name}. ` : ''}Build your streak. Track your consistency. Improve your rank.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
            <button
              type="button"
              onClick={onLogout}
              className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="mb-4">
          <CountdownCard examDate={examDate} setExamDate={setExamDate} />
        </div>

        {error ? (
          <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300">
            {error}
          </div>
        ) : null}

        {(appliedRange.startDate || appliedRange.endDate) && (
          <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
            <span>
              Showing filtered stats from {appliedRange.startDate || 'start'} to {appliedRange.endDate || 'today'}.
            </span>
            <button
              type="button"
              onClick={handleClearRange}
              className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 px-2 py-1 text-xs font-semibold transition hover:bg-emerald-100 dark:border-emerald-700 dark:hover:bg-emerald-900/40"
              aria-label="Clear date filter"
              title="Clear filter"
            >
              <X size={14} />
            </button>
          </div>
        )}

        <div className="dashboard-grid">
          <div className="dashboard-main">
            <DashboardCards stats={stats} />
            <ProgressTrendChart data={progressTrend} />
            <AccuracyChart data={trend} />
            <QuestionPeriodBarChart data={questionPeriods} />
            <QuestionTrendChart data={questionTrend} onPeriodChange={handleQuestionPeriodChange} />
            <ExamMarksBarChart data={examMarks} />
            <HeatmapCalendar
              heatmapData={heatmap}
              submissions={submissions}
              activeDays={stats.total_active_days || 0}
            />
          </div>

          <div className="dashboard-side">
            <DailyReminderSettings />
            <DateRangeFilter range={range} setRange={setRange} onApply={handleApplyRange} />
            <AddPracticeForm onSubmit={handleAddPractice} loading={loading} />
            <QuestionTargetBar todaysQuestions={stats.todays_questions || 0} target={200} />
            <MotivationQuote key={quote} quote={quote} />
            <ExamMarksForm onSubmit={handleAddExamMark} loading={examLoading} />
            <IncorrectRevisionTracker
              data={incorrectRevisions}
              onSubmit={handleAddIncorrectRevision}
              loading={revisionLoading}
            />
            <div className="glass-card">
              <h2 className="mb-2 text-lg font-semibold text-slate-900 dark:text-slate-100">
                INICET Essentials
              </h2>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                Track questions daily, review incorrects every night, log mock marks weekly, and keep the streak
                alive even on low-energy days by chipping away at your daily target.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

