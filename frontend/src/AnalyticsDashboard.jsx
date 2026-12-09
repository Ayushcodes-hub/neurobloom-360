import { useEffect, useMemo, useState } from 'react'
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, BarChart, Bar, PieChart, Pie, Cell, Legend
} from 'recharts'
import {
  Activity, Target, Clock, CheckCircle2, RefreshCw, TrendingUp
} from 'lucide-react'
import './AnalyticsDashboard.css'

export default function AnalyticsDashboard({ client, patients = [], assignments = [], role = 'parent' }) {
  const [childId, setChildId] = useState('')
  const [sessions, setSessions] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    if (!patients.length) {
      setChildId('')
      return
    }
    if (!patients.some(patient => patient.id === childId)) {
      setChildId(patients[0].id)
    }
  }, [patients, childId])

  useEffect(() => {
    if (!client || !childId) {
      setSessions([])
      return
    }

    let active = true

    async function loadSessions() {
      setLoading(true)
      setError('')

      const { data, error: queryError } = await client
        .from('game_sessions')
        .select(`
          id, child_id, game_id, started_at, completed_at,
          duration_seconds, attempts, correct_responses,
          hints_used, completion_status,
          game_catalog(name, skill_category)
        `)
        .eq('child_id', childId)
        .order('started_at', { ascending: true })
        .limit(500)

      if (!active) return

      if (queryError) {
        setError(queryError.message)
        setSessions([])
      } else {
        setSessions(data || [])
      }

      setLoading(false)
    }

    loadSessions()

    return () => {
      active = false
    }
  }, [client, childId, refreshKey])

  const selectedChild = patients.find(patient => patient.id === childId)

  const metrics = useMemo(() => {
    const completed = sessions.filter(s => s.completion_status === 'completed')
    const attempts = completed.reduce((sum, s) => sum + Number(s.attempts || 0), 0)
    const correct = completed.reduce((sum, s) => sum + Number(s.correct_responses || 0), 0)
    const seconds = completed.reduce((sum, s) => sum + Number(s.duration_seconds || 0), 0)
    const hints = completed.reduce((sum, s) => sum + Number(s.hints_used || 0), 0)

    return {
      completed: completed.length,
      total: sessions.length,
      accuracy: attempts ? Math.round(correct / attempts * 100) : 0,
      attempts,
      correct,
      seconds,
      hints
    }
  }, [sessions])

  const trend = useMemo(() => {
    const groups = {}

    sessions.forEach(session => {
      if (!session.started_at || session.completion_status !== 'completed') return
      const key = new Date(session.started_at).toISOString().slice(0, 10)
      if (!groups[key]) groups[key] = { date: key, attempts: 0, correct: 0 }
      groups[key].attempts += Number(session.attempts || 0)
      groups[key].correct += Number(session.correct_responses || 0)
    })

    return Object.values(groups)
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(-14)
      .map(item => ({
        ...item,
        label: new Date(item.date + 'T00:00:00').toLocaleDateString(undefined, {
          day: 'numeric', month: 'short'
        }),
        accuracy: item.attempts ? Math.round(item.correct / item.attempts * 100) : 0
      }))
  }, [sessions])

  const skills = useMemo(() => {
    const groups = {}

    sessions.filter(s => s.completion_status === 'completed').forEach(session => {
      const category = session.game_catalog?.skill_category || 'Uncategorised'
      if (!groups[category]) groups[category] = { skill: category, attempts: 0, correct: 0 }
      groups[category].attempts += Number(session.attempts || 0)
      groups[category].correct += Number(session.correct_responses || 0)
    })

    return Object.values(groups).map(item => ({
      ...item,
      accuracy: item.attempts ? Math.round(item.correct / item.attempts * 100) : 0
    }))
  }, [sessions])

  const completion = [
    { name: 'Completed', value: metrics.completed },
    { name: 'Other', value: Math.max(0, metrics.total - metrics.completed) }
  ].filter(item => item.value > 0)

  const activeAssignments = assignments.filter(
    item => item.child_id === childId && item.status === 'active'
  ).length

  const formatDuration = seconds => {
    const minutes = Math.floor(seconds / 60)
    const remainder = Math.round(seconds % 60)
    return minutes ? `${minutes}m ${remainder}s` : `${remainder}s`
  }

  return (
    <section className="page-content analytics-dashboard">
      <div className="analytics-heading">
        <div>
          <div className="eyebrow">NEUROBLOOM / ANALYTICS</div>
          <h2>{role === 'doctor' ? 'Clinical progress analytics' : 'Child progress analytics'}</h2>
          <p>
            {role === 'doctor'
              ? 'Review activity outcomes and learning trends for an assigned patient.'
              : 'Understand your child’s activity, participation and progress.'}
          </p>
        </div>
        <button className="secondary" onClick={() => setRefreshKey(k => k + 1)}>
          <RefreshCw size={15} /> Refresh data
        </button>
      </div>

      <div className="panel analytics-selector">
        <label htmlFor="analytics-child">
          {role === 'doctor' ? 'Select patient' : 'Select child'}
        </label>
        <select
          id="analytics-child"
          value={childId}
          onChange={event => setChildId(event.target.value)}
        >
          {!patients.length && <option value="">No accessible profiles</option>}
          {patients.map(patient => (
            <option key={patient.id} value={patient.id}>{patient.display_name}</option>
          ))}
        </select>
        {selectedChild && (
          <span className="analytics-selected-name">
            Viewing: {selectedChild.display_name}
          </span>
        )}
      </div>

      {!patients.length && (
        <div className="panel analytics-empty">
          No child or patient profiles are available to this account.
        </div>
      )}

      {error && <div className="notice warning">Unable to load analytics: {error}</div>}

      {childId && (
        <>
          <div className="analytics-metrics">
            <div className="panel analytics-metric">
              <span><CheckCircle2 size={18} /> Completed sessions</span>
              <strong>{loading ? '—' : metrics.completed}</strong>
              <small>{metrics.total} total recorded sessions</small>
            </div>
            <div className="panel analytics-metric">
              <span><Target size={18} /> Average accuracy</span>
              <strong>{loading ? '—' : `${metrics.accuracy}%`}</strong>
              <small>{metrics.correct} correct of {metrics.attempts} attempts</small>
            </div>
            <div className="panel analytics-metric">
              <span><Clock size={18} /> Time spent</span>
              <strong>{loading ? '—' : formatDuration(metrics.seconds)}</strong>
              <small>Across completed sessions</small>
            </div>
            <div className="panel analytics-metric">
              <span><Activity size={18} /> Active assignments</span>
              <strong>{activeAssignments}</strong>
              <small>{metrics.hints} hints used in completed sessions</small>
            </div>
          </div>

          {loading && <div className="panel analytics-empty">Loading activity analytics…</div>}

          {!loading && !sessions.length && !error && (
            <div className="panel analytics-empty">
              <Activity size={25} />
              <strong>No game sessions recorded yet</strong>
              <span>Completed activities will appear here after gameplay results are saved.</span>
            </div>
          )}

          {!loading && sessions.length > 0 && (
            <>
              <div className="analytics-chart-grid">
                <div className="panel analytics-chart-panel">
                  <div className="analytics-panel-heading">
                    <div><h3>Accuracy over time</h3><p>Daily accuracy from completed sessions</p></div>
                    <TrendingUp size={19} />
                  </div>
                  <div className="analytics-chart">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={trend}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="label" />
                        <YAxis domain={[0, 100]} unit="%" />
                        <Tooltip formatter={value => [`${value}%`, 'Accuracy']} />
                        <Line type="monotone" dataKey="accuracy" stroke="#3978c5" strokeWidth={3} dot={{ r: 4 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  {!trend.length && <p className="muted">No completed-session accuracy data yet.</p>}
                </div>

                <div className="panel analytics-chart-panel">
                  <div className="analytics-panel-heading">
                    <div><h3>Session completion</h3><p>Completed versus other recorded sessions</p></div>
                    <Activity size={19} />
                  </div>
                  <div className="analytics-chart">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={completion} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={85} label>{completion.map(item => <Cell key={item.name} fill={item.name === 'Completed' ? '#319b78' : '#d6a34a'} />)}</Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="panel analytics-chart-panel analytics-wide">
                  <div className="analytics-panel-heading">
                    <div><h3>Skill-category performance</h3><p>Accuracy grouped by the game catalogue skill category</p></div>
                    <Target size={19} />
                  </div>
                  {skills.length ? (
                    <div className="analytics-chart">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={skills} margin={{ top: 10, right: 15, left: 0, bottom: 10 }}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} />
                          <XAxis dataKey="skill" />
                          <YAxis domain={[0, 100]} unit="%" />
                          <Tooltip formatter={value => [`${value}%`, 'Accuracy']} />
                          <Bar dataKey="accuracy" name="Accuracy" fill="#3978c5" radius={[6, 6, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  ) : <p className="muted">No skill-category data available.</p>}
                </div>
              </div>

              <div className="panel analytics-history">
                <div className="analytics-panel-heading">
                  <div><h3>Recent activity</h3><p>Saved game-session records</p></div>
                  <span>{sessions.length} sessions</span>
                </div>
                <div className="analytics-table-wrap">
                  <table>
                    <thead>
                      <tr><th>Activity</th><th>Date</th><th>Attempts</th><th>Correct</th><th>Accuracy</th><th>Status</th></tr>
                    </thead>
                    <tbody>
                      {[...sessions].reverse().slice(0, 20).map(session => {
                        const attempts = Number(session.attempts || 0)
                        const correct = Number(session.correct_responses || 0)
                        const accuracy = attempts ? Math.round(correct / attempts * 100) : 0
                        return (
                          <tr key={session.id}>
                            <td>{session.game_catalog?.name || 'Game activity'}</td>
                            <td>{session.started_at ? new Date(session.started_at).toLocaleDateString() : '—'}</td>
                            <td>{attempts}</td>
                            <td>{correct}</td>
                            <td>{session.completion_status === 'completed' ? `${accuracy}%` : '—'}</td>
                            <td><span className={`analytics-status ${session.completion_status}`}>{session.completion_status?.replace('_', ' ') || 'unknown'}</span></td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </>
      )}
    </section>
  )
}