
import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Activity,
  ArrowRight,
  BarChart3,
  Baby,
  BookOpen,
  Brain,
  CheckCircle2,
  Clock3,
  Gamepad2,
  Heart,
  Home,
  Lightbulb,
  LoaderCircle,
  LogOut,
  Menu,
  MessageCircle,
  Play,
  Send,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
  X,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  api,
  getSession,
  signIn,
  signOut,
  signUp,
  supabase,
} from './lib'
import './App.css'
import { GameLibrary, CareHub } from './FeatureHub'

const roleNames = {
  child: 'Child',
  parent: 'Parent',
  therapist: 'Therapist',
  admin: 'Administrator',
}

const navigation = {
  child: [
    { id: 'home', label: 'My space', icon: Home },
    { id: 'activities', label: 'Activities', icon: Gamepad2 },
    { id: 'progress', label: 'My progress', icon: BarChart3 },
    { id: 'assistant', label: 'AI companion', icon: Sparkles },
    { id: 'resources', label: 'Help & resources', icon: BookOpen },
  ],
  parent: [
    { id: 'home', label: 'Overview', icon: Home },
    { id: 'children', label: 'My children', icon: Baby },
    { id: 'progress', label: 'Progress', icon: BarChart3 },
    { id: 'assistant', label: 'AI insights', icon: Sparkles },
    { id: 'resources', label: 'Resources', icon: BookOpen },
  ],
  therapist: [
    { id: 'home', label: 'Overview', icon: Home },
    { id: 'children', label: 'My children', icon: Users },
    { id: 'progress', label: 'Progress', icon: BarChart3 },
    { id: 'assistant', label: 'AI insights', icon: Sparkles },
    { id: 'resources', label: 'Resources', icon: BookOpen },
  ],
  admin: [
    { id: 'home', label: 'Overview', icon: Home },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'resources', label: 'Resources', icon: BookOpen },
  ],
}

const safeArray = (value) => {
  if (Array.isArray(value)) return value
  for (const key of ['items', 'data', 'results', 'activities', 'children', 'users']) {
    if (Array.isArray(value?.[key])) return value[key]
  }
  return []
}

const displayName = (user, profile) =>
  profile?.full_name ||
  profile?.name ||
  user?.user_metadata?.full_name ||
  user?.email?.split('@')[0] ||
  'Friend'

const normalizeRole = (value) => {
  const role = String(value || 'child').toLowerCase()
  return ['child', 'parent', 'therapist', 'admin'].includes(role)
    ? role
    : 'child'
}

function App() {
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const [role, setRole] = useState('child')
  const [page, setPage] = useState('home')
  const [dashboard, setDashboard] = useState({})
  const [activities, setActivities] = useState([])
  const [children, setChildren] = useState([])
  const [users, setUsers] = useState([])
  const [progress, setProgress] = useState(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState('')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [selectedChild, setSelectedChild] = useState(null)

  const loadWorkspace = useCallback(async () => {
    setError('')
    setRefreshing(true)

    try {
      const [meResult, dashboardResult, activitiesResult] =
        await Promise.allSettled([
          api.me(),
          api.dashboard(),
          api.activities(),
        ])

      if (meResult.status === 'fulfilled') {
        const me = meResult.value
        const currentProfile = me?.profile || me?.user || me
        setProfile(currentProfile)
        setRole(normalizeRole(
          me?.role ||
          currentProfile?.role ||
          session?.user?.user_metadata?.role
        ))
      } else {
        throw meResult.reason
      }

      if (dashboardResult.status === 'fulfilled') {
        setDashboard(dashboardResult.value || {})
        setChildren(safeArray(dashboardResult.value?.children))
      }

      if (activitiesResult.status === 'fulfilled') {
        setActivities(safeArray(activitiesResult.value))
      }

      const currentRole = normalizeRole(
        meResult.value?.role ||
        meResult.value?.profile?.role ||
        meResult.value?.user?.role
      )

      if (currentRole === 'parent') {
        const result = await api.parentChildren()
        setChildren(safeArray(result))
      } else if (currentRole === 'therapist') {
        const result = await api.therapistChildren()
        setChildren(safeArray(result))
      } else if (currentRole === 'admin') {
        const result = await api.adminUsers()
        setUsers(safeArray(result))
      }
    } catch (err) {
      setError(err.message || 'Unable to load your workspace.')
    } finally {
      setRefreshing(false)
      setLoading(false)
    }
  }, [session])

  useEffect(() => {
    let active = true

    async function initialize() {
      try {
        const currentSession = await getSession()
        if (!active) return
        setSession(currentSession)

        if (!currentSession) {
          setLoading(false)
          return
        }
      } catch (err) {
        if (active) {
          setError(err.message)
          setLoading(false)
        }
      }
    }

    initialize()

    if (!supabase) return () => { active = false }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!active) return
      setSession(nextSession)
      if (!nextSession) {
        setProfile(null)
        setDashboard({})
        setLoading(false)
      }
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (session) {
      loadWorkspace()
    }
  }, [session, loadWorkspace])

  async function handleLogout() {
    try {
      await signOut()
      setSession(null)
      setProfile(null)
      setDashboard({})
      setPage('home')
    } catch (err) {
      setError(err.message)
    }
  }

  async function openChildProgress(child) {
    setSelectedChild(child)
    setPage('progress')

    const childId = child?.id || child?.child_id
    if (!childId) return

    try {
      const result = await api.progress(childId)
      setProgress(result)
    } catch (err) {
      setError(err.message)
    }
  }

  const name = displayName(session?.user, profile)
  const navItems = navigation[role] || navigation.child

  if (loading) {
    return <LoadingScreen />
  }

  if (!session) {
    return <AuthScreen onAuthenticated={setSession} />
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileMenu ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Brain size={25} /></div>
          <div>
            <strong>neurobloom</strong>
            <span>Growing together</span>
          </div>
          <button
            className="icon-button mobile-close"
            onClick={() => setMobileMenu(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav className="side-nav">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                className={`nav-link ${page === item.id ? 'active' : ''}`}
                onClick={() => {
                  setPage(item.id)
                  setMobileMenu(false)
                  setError('')
                }}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="support-card">
            <div className="support-icon"><Heart size={18} /></div>
            <strong>Every little step matters.</strong>
            <p>Progress grows with patience, care and encouragement.</p>
          </div>

          <button className="nav-link logout-link" onClick={handleLogout}>
            <LogOut size={19} />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {mobileMenu && (
        <button
          className="mobile-overlay"
          onClick={() => setMobileMenu(false)}
          aria-label="Close navigation"
        />
      )}

      <main className="main-area">
        <header className="topbar">
          <button
            className="icon-button menu-button"
            onClick={() => setMobileMenu(true)}
            aria-label="Open navigation"
          >
            <Menu size={21} />
          </button>

          <div className="breadcrumb">
            <span>NeuroBloom</span>
            <span className="breadcrumb-divider">/</span>
            <strong>{navItems.find((item) => item.id === page)?.label || 'Overview'}</strong>
          </div>

          <div className="topbar-user">
            <div className="online-indicator" />
            <div className="avatar">{name.charAt(0).toUpperCase()}</div>
            <div className="user-details">
              <strong>{name}</strong>
              <span>{roleNames[role]}</span>
            </div>
          </div>
        </header>

        <div className="page-content">
          {error && (
            <div className="alert alert-error">
              <span>{error}</span>
              <button onClick={() => setError('')} aria-label="Dismiss error">
                <X size={17} />
              </button>
            </div>
          )}

          {refreshing && (
            <div className="refresh-indicator">
              <LoaderCircle size={15} className="spin" />
              Updating your workspaceâ€¦
            </div>
          )}

          {page === 'home' && (
            <Dashboard
              role={role}
              name={name}
              dashboard={dashboard}
              activities={activities}
              childrenList={children}
              users={users}
              onNavigate={setPage}
              onOpenChild={openChildProgress}
            />
          )}

          {page === 'activities' && (
            <Activities
              activities={activities}
              onComplete={async (activity) => {
                try {
                  const childId = children[0]?.id
                  if (!childId) {
                    throw new Error('No child profile is linked to this account. Ask your administrator to create or link a child profile.')
                  }
                  await api.saveSession({
                    child_id: childId,
                    activity_id: activity.id || null,
                    score: activity.score,
                    duration_seconds: activity.duration_seconds,
                    feedback: activity.feedback,
                  })
                  setError('')
                  await loadWorkspace()
                } catch (err) {
                  setError(`Could not save this session: ${err.message}`)
                }
              }}
            />
          )}

          {page === 'children' && (
            <ChildrenPage
              role={role}
              childrenList={children}
              onOpenChild={openChildProgress}
            />
          )}

          {page === 'progress' && (
            <ProgressPage
              role={role}
              progress={progress}
              selectedChild={selectedChild}
              dashboard={dashboard}
            />
          )}

          {page === 'assistant' && <Assistant role={role} />}

          {page === 'resources' && <Resources role={role} />}

          {page === 'users' && <UsersPage users={users} />}

          <footer className="page-footer">
            <span>Â© {new Date().getFullYear()} NeuroBloom</span>
            <span>Care â€¢ Growth â€¢ Connection</span>
          </footer>
        </div>
      </main>
    </div>
  )
}

function LoadingScreen() {
  return (
    <div className="loading-screen">
      <div className="brand-mark"><Brain size={29} /></div>
      <strong>neurobloom</strong>
      <LoaderCircle className="spin" size={23} />
      <span>Preparing your spaceâ€¦</span>
    </div>
  )
}

function AuthScreen({ onAuthenticated }) {
  const [mode, setMode] = useState('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  async function submit(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    setMessage('')

    try {
      if (mode === 'login') {
        const result = await signIn(email, password)
        onAuthenticated(result.session)
      } else {
        const result = await signUp(email, password, name)

        if (result.session) {
          onAuthenticated(result.session)
        } else {
          setMessage('Account created. Check your email to confirm your account before signing in.')
          setMode('login')
        }
      }
    } catch (err) {
      setError(err.message || 'Authentication failed.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="auth-layout">
      <section className="auth-story">
        <div className="auth-brand">
          <div className="brand-mark"><Brain size={26} /></div>
          <strong>neurobloom</strong>
        </div>

        <div className="story-content">
          <span className="eyebrow light-eyebrow">
            <Sparkles size={15} /> A little progress, every day
          </span>
          <h1>Every mind has its own way to <em>bloom.</em></h1>
          <p>
            A supportive space where children, families and therapists
            come together to celebrate growth, one small step at a time.
          </p>

          <div className="story-points">
            <div><Heart size={18} /><span>Encouraging experiences</span></div>
            <div><ShieldCheck size={18} /><span>Carefully protected information</span></div>
            <div><Users size={18} /><span>Families and professionals together</span></div>
          </div>
        </div>

        <div className="auth-decoration decoration-one" />
        <div className="auth-decoration decoration-two" />
        <span className="auth-bottom-note">Care â€¢ Growth â€¢ Connection</span>
      </section>

      <section className="auth-panel">
        <div className="auth-form-wrap">
          <span className="eyebrow">WELCOME TO NEUROBLOOM</span>
          <h2>{mode === 'login' ? 'Welcome back' : 'Create your account'}</h2>
          <p className="muted">
            {mode === 'login'
              ? 'Sign in to continue to your workspace.'
              : 'Start your NeuroBloom journey.'}
          </p>

          {error && <div className="alert alert-error">{error}</div>}
          {message && <div className="alert alert-success">{message}</div>}

          <form onSubmit={submit} className="auth-form">
            {mode === 'signup' && (
              <label>
                Full name
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  autoComplete="name"
                  required
                />
              </label>
            )}

            <label>
              Email address
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </label>

            <label>
              Password
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                minLength={6}
                required
              />
            </label>

            <button className="primary-button auth-submit" disabled={busy}>
              {busy ? <LoaderCircle className="spin" size={18} /> : null}
              {busy ? 'Please waitâ€¦' : mode === 'login' ? 'Sign in' : 'Create account'}
              {!busy && <ArrowRight size={18} />}
            </button>
          </form>

          <div className="auth-switch">
            {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}
            <button
              onClick={() => {
                setMode(mode === 'login' ? 'signup' : 'login')
                setError('')
                setMessage('')
              }}
            >
              {mode === 'login' ? 'Create account' : 'Sign in'}
            </button>
          </div>

          <p className="auth-privacy">
            Your workspace access is determined by your assigned account role.
          </p>
        </div>
      </section>
    </div>
  )
}

function Dashboard({
  role,
  name,
  dashboard,
  activities,
  childrenList,
  users,
  onNavigate,
  onOpenChild,
}) {
  const stats = dashboard?.stats || dashboard?.summary || dashboard || {}

  const statCards = role === 'child'
    ? [
        { label: 'Activities available', value: activities.length, icon: Gamepad2 },
        { label: 'Completed sessions', value: stats.completed_sessions ?? stats.sessions_completed ?? 'â€”', icon: CheckCircle2 },
        { label: 'Learning minutes', value: stats.total_minutes ?? 'â€”', icon: Clock3 },
      ]
    : role === 'parent' || role === 'therapist'
      ? [
          { label: 'Children connected', value: childrenList.length, icon: Users },
          { label: 'Completed sessions', value: stats.completed_sessions ?? 'â€”', icon: CheckCircle2 },
          { label: 'Activities available', value: activities.length, icon: Activity },
        ]
      : [
          { label: 'Registered users', value: users.length, icon: Users },
          { label: 'Activities', value: activities.length, icon: Gamepad2 },
          { label: 'Platform status', value: 'Connected', icon: ShieldCheck },
        ]

  return (
    <div className="page-stack">
      <section className="welcome-banner">
        <div className="welcome-copy">
          <span className="eyebrow light-eyebrow">
            <Sparkles size={15} /> YOUR NEUROBLOOM SPACE
          </span>
          <h1>{role === 'child' ? `Hello, ${name}!` : `Welcome back, ${name}.`}</h1>
          <p>
            {role === 'child'
              ? 'Ready to explore, learn and celebrate something new today?'
              : 'Here is an overview of your NeuroBloom workspace.'}
          </p>
          {role === 'child' && (
            <button className="banner-button" onClick={() => onNavigate('activities')}>
              Explore activities <ArrowRight size={17} />
            </button>
          )}
        </div>
        <div className="welcome-art">
          <div className="art-orbit orbit-a" />
          <div className="art-orbit orbit-b" />
          <div className="art-center"><Brain size={57} /></div>
          <Sparkles className="art-sparkle sparkle-a" size={23} />
          <Heart className="art-sparkle sparkle-b" size={25} />
        </div>
      </section>

      <section className="stats-grid">
        {statCards.map((stat) => {
          const Icon = stat.icon
          return (
            <article className="stat-card" key={stat.label}>
              <div className="stat-icon"><Icon size={20} /></div>
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
            </article>
          )
        })}
      </section>

      <section className="section-heading">
        <div>
          <span className="eyebrow">YOUR WORKSPACE</span>
          <h2>{role === 'child' ? 'Discover something new' : 'Your next steps'}</h2>
        </div>
      </section>

      <div className="quick-grid">
        {role === 'child' ? (
          <>
            <QuickCard
              icon={Gamepad2}
              title="Explore activities"
              description="Find activities designed to make learning engaging."
              action="Browse activities"
              onClick={() => onNavigate('activities')}
            />
            <QuickCard
              icon={BarChart3}
              title="My progress"
              description="Look back at your completed activities and milestones."
              action="View progress"
              onClick={() => onNavigate('progress')}
            />
            <QuickCard
              icon={Sparkles}
              title="AI companion"
              description="Explore supportive ideas and learning suggestions."
              action="Open companion"
              onClick={() => onNavigate('assistant')}
            />
          </>
        ) : (
          <>
            <QuickCard
              icon={Users}
              title={role === 'admin' ? 'User overview' : 'Connected children'}
              description="Review the people connected to your workspace."
              action="View people"
              onClick={() => onNavigate(role === 'admin' ? 'users' : 'children')}
            />
            <QuickCard
              icon={BarChart3}
              title="Progress overview"
              description="Review available progress information and activity records."
              action="View progress"
              onClick={() => onNavigate('progress')}
            />
            <QuickCard
              icon={Lightbulb}
              title="AI insights"
              description="Ask for supportive ideas based on your context."
              action="Explore insights"
              onClick={() => onNavigate('assistant')}
            />
          </>
        )}
      </div>

      {role === 'child' && (
        <section className="content-card">
          <div className="card-heading">
            <div>
              <span className="eyebrow">GET STARTED</span>
              <h2>Activities for you</h2>
            </div>
            <button className="text-button" onClick={() => onNavigate('activities')}>
              See all <ArrowRight size={16} />
            </button>
          </div>
          {activities.length ? (
            <div className="activity-mini-grid">
              {activities.slice(0, 3).map((activity, index) => (
                <ActivityCard key={activity.id || index} activity={activity} compact />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Gamepad2}
              title="Your activities will appear here"
              text="There are no activities available right now."
            />
          )}
        </section>
      )}

      {(role === 'parent' || role === 'therapist') && (
        <section className="content-card">
          <div className="card-heading">
            <div>
              <span className="eyebrow">PEOPLE</span>
              <h2>{role === 'parent' ? 'Your children' : 'Assigned children'}</h2>
            </div>
            <button className="text-button" onClick={() => onNavigate('children')}>
              View all <ArrowRight size={16} />
            </button>
          </div>
          {childrenList.length ? (
            <div className="people-list">
              {childrenList.slice(0, 4).map((child, index) => (
                <PersonRow
                  key={child.id || index}
                  person={child}
                  onClick={() => onOpenChild(child)}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Users}
              title="No children linked yet"
              text="Children connected to your account will appear here."
            />
          )}
        </section>
      )}

      {role === 'admin' && (
        <section className="content-card">
          <div className="card-heading">
            <div>
              <span className="eyebrow">PLATFORM</span>
              <h2>Recent users</h2>
            </div>
            <button className="text-button" onClick={() => onNavigate('users')}>
              View all <ArrowRight size={16} />
            </button>
          </div>
          {users.length ? users.slice(0, 5).map((user, index) => (
            <PersonRow key={user.id || index} person={user} />
          )) : (
            <EmptyState icon={Users} title="No user records available" text="User records will appear here." />
          )}
        </section>
      )}
    </div>
  )
}

function QuickCard({ icon: Icon, title, description, action, onClick }) {
  return (
    <button className="quick-card" onClick={onClick}>
      <div className="quick-icon"><Icon size={22} /></div>
      <h3>{title}</h3>
      <p>{description}</p>
      <span>{action} <ArrowRight size={16} /></span>
    </button>
  )
}

function Activities({ activities, onComplete }) {
  return <GameLibrary activities={activities} onComplete={onComplete} />
  /* Legacy activity listing retained below for reference. */
  return (
    <div className="page-stack">
      <PageHeading
        eyebrow="PLAY â€¢ LEARN â€¢ GROW"
        title="Explore activities"
        description="Choose an activity and take it at your own pace."
      />

      {activities.length ? (
        <div className="activity-grid">
          {activities.map((activity, index) => (
            <ActivityCard
              key={activity.id || index}
              activity={activity}
              onComplete={onComplete}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Gamepad2}
          title="No activities available yet"
          text="Activities will appear here when they are published."
        />
      )}
    </div>
  )
}

function ActivityCard({ activity, onComplete, compact = false }) {
  const [busy, setBusy] = useState(false)
  const [completed, setCompleted] = useState(false)

  const title = activity.title || activity.name || 'Learning activity'
  const description = activity.description || 'An activity to explore at your own pace.'
  const category = activity.category || activity.type || 'Learning'
  const duration = activity.duration_minutes || activity.duration

  async function complete() {
    if (!onComplete) return
    setBusy(true)
    try {
      await onComplete(activity)
      setCompleted(true)
    } finally {
      setBusy(false)
    }
  }

  return (
    <article className={`activity-card ${compact ? 'activity-compact' : ''}`}>
      <div className="activity-card-top">
        <div className="activity-symbol"><Brain size={24} /></div>
        <span className="category-pill">{category}</span>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="activity-meta">
        {duration && <span><Clock3 size={14} /> {duration} min</span>}
        {activity.difficulty && <span>{activity.difficulty}</span>}
      </div>
      {!compact && (
        <button
          className={`primary-button activity-action ${completed ? 'completed-button' : ''}`}
          onClick={complete}
          disabled={busy || completed}
        >
          {busy
            ? <LoaderCircle className="spin" size={17} />
            : completed
              ? <CheckCircle2 size={17} />
              : <Play size={17} />}
          {busy ? 'Savingâ€¦' : completed ? 'Session saved' : 'Complete activity'}
        </button>
      )}
    </article>
  )
}

function ChildrenPage({ role, childrenList, onOpenChild }) {
  return (
    <div className="page-stack">
      <PageHeading
        eyebrow="CONNECTED PEOPLE"
        title={role === 'parent' ? 'My children' : 'Assigned children'}
        description="Open a profile to view the progress information available to your account."
      />
      {childrenList.length ? (
        <div className="people-grid">
          {childrenList.map((child, index) => (
            <button
              className="person-card"
              key={child.id || index}
              onClick={() => onOpenChild(child)}
            >
              <div className="person-avatar">{(child.display_name || child.name || child.full_name || 'C').charAt(0)}</div>
              <h3>{child.display_name || child.name || child.full_name || 'Child profile'}</h3>
              <p>{child.age ? `${child.age} years old` : child.email || 'Profile connected'}</p>
              <span>View progress <ArrowRight size={15} /></span>
            </button>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Users}
          title="No linked profiles found"
          text="When a child is connected to your account, their profile will appear here."
        />
      )}
    </div>
  )
}

function ProgressPage({ role, progress, selectedChild, dashboard }) {
  const data = progress?.history || progress?.weekly_progress || progress?.data || progress?.sessions || []
  const chartData = Array.isArray(data) ? data.map(item => ({ date: item.date || item.completed_at?.slice(0, 10) || '', value: item.value ?? item.score ?? 0 })) : []
  const summary = progress?.summary || progress?.stats || {}

  return (
    <div className="page-stack">
      <PageHeading
        eyebrow="GROWTH OVER TIME"
        title={selectedChild
          ? `${selectedChild.name || selectedChild.full_name || 'Child'}'s progress`
          : role === 'child' ? 'My progress' : 'Progress overview'}
        description="A view of recorded activity and progress information."
      />

      <div className="stats-grid progress-stats">
        <StatCard
          icon={CheckCircle2}
          label="Completed sessions"
          value={summary.completed_sessions ?? progress?.completed_sessions ?? 'â€”'}
        />
        <StatCard
          icon={Clock3}
          label="Time spent"
          value={summary.total_minutes != null ? `${summary.total_minutes} min` : 'â€”'}
        />
        <StatCard
          icon={Activity}
          label="Activities"
          value={summary.activities_count ?? progress?.activities_count ?? 'â€”'}
        />
      </div>

      <section className="content-card chart-card">
        <div className="card-heading">
          <div>
            <span className="eyebrow">ACTIVITY HISTORY</span>
            <h2>Progress over time</h2>
          </div>
        </div>

        {chartData.length ? (
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="progressFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b78d8" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#8b78d8" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#eeeaf3" />
                <XAxis dataKey="date" tick={{ fill: '#8b8497', fontSize: 12 }} />
                <YAxis tick={{ fill: '#8b8497', fontSize: 12 }} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#8b78d8"
                  strokeWidth={3}
                  fill="url(#progressFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <EmptyState
            icon={BarChart3}
            title="Progress data will appear here"
            text="Once activity sessions are recorded, available progress information will be shown here."
          />
        )}
      </section>
    </div>
  )
}

function StatCard({ icon: Icon, label, value }) {
  return (
    <article className="stat-card">
      <div className="stat-icon"><Icon size={20} /></div>
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  )
}

function Assistant({ role }) {
  const [prompt, setPrompt] = useState('')
  const [response, setResponse] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function ask(event) {
    event.preventDefault()
    if (!prompt.trim()) return

    setBusy(true)
    setError('')
    setResponse('')

    try {
      const result = await api.recommend({ goal: prompt.trim(), category: 'general' })
      const answer =
        result?.recommendation ||
        result?.response ||
        result?.answer ||
        result?.message ||
        (typeof result === 'string' ? result : JSON.stringify(result, null, 2))

      setResponse(answer)
    } catch (err) {
      setError(err.message || 'Unable to generate a recommendation.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="page-stack">
      <PageHeading
        eyebrow="GROQ-POWERED SUPPORT"
        title="AI companion"
        description="Explore supportive ideas and general activity suggestions."
      />

      <section className="assistant-card">
        <div className="assistant-intro">
          <div className="assistant-orb"><Sparkles size={30} /></div>
          <span className="eyebrow">NEUROBLOOM AI</span>
          <h2>What would you like help exploring?</h2>
          <p>
            Ask for general learning ideas, activity suggestions or ways
            to encourage engagement.
          </p>
        </div>

        <form className="assistant-form" onSubmit={ask}>
          <textarea
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            placeholder={
              role === 'child'
                ? 'What would be a fun activity to try?'
                : 'Describe the learning goal or activity you would like ideas forâ€¦'
            }
            rows={4}
          />
          <div className="assistant-form-bottom">
            <span>AI suggestions are supportive ideas, not clinical diagnoses.</span>
            <button className="primary-button" disabled={busy || !prompt.trim()}>
              {busy ? <LoaderCircle className="spin" size={17} /> : <Send size={17} />}
              {busy ? 'Thinkingâ€¦' : 'Ask NeuroBloom'}
            </button>
          </div>
        </form>

        {error && <div className="alert alert-error">{error}</div>}

        {response && (
          <div className="ai-response">
            <div className="response-heading">
              <Sparkles size={18} />
              <strong>NeuroBloom suggestion</strong>
            </div>
            <p>{response}</p>
          </div>
        )}
      </section>
    </div>
  )
}

function Resources({ role }) {
  return <CareHub role={role} />
  /* Legacy resource cards retained below for reference. */
  const resources = [
    {
      icon: Heart,
      title: 'Encouragement and routines',
      text: 'Build predictable, supportive routines and celebrate small steps.',
    },
    {
      icon: BookOpen,
      title: 'Learning through play',
      text: 'Use playful, age-appropriate activities to encourage exploration.',
    },
    {
      icon: Users,
      title: 'Working together',
      text: 'Keep communication open between families and professionals.',
    },
  ]

  return (
    <div className="page-stack">
      <PageHeading
        eyebrow="LEARN TOGETHER"
        title="Helpful resources"
        description="A starting point for supportive learning and collaboration."
      />
      <div className="resource-grid">
        {resources.map((resource) => {
          const Icon = resource.icon
          return (
            <article className="resource-card" key={resource.title}>
              <div className="quick-icon"><Icon size={22} /></div>
              <h3>{resource.title}</h3>
              <p>{resource.text}</p>
            </article>
          )
        })}
      </div>
    </div>
  )
}

function UsersPage({ users }) {
  return (
    <div className="page-stack">
      <PageHeading
        eyebrow="PLATFORM MANAGEMENT"
        title="User directory"
        description="User information returned by the administrator API."
      />

      <section className="content-card">
        {users.length ? (
          <div className="table-scroll">
            <table className="user-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Email</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, index) => (
                  <tr key={user.id || index}>
                    <td>{user.full_name || user.name || 'â€”'}</td>
                    <td>{user.email || 'â€”'}</td>
                    <td><span className="category-pill">{user.role || 'â€”'}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState
            icon={Users}
            title="No users to display"
            text="The administrator endpoint has not returned any user records."
          />
        )}
      </section>
    </div>
  )
}

function PersonRow({ person, onClick }) {
  const name = person.display_name || person.name || person.full_name || person.email || 'Profile'
  return (
    <button className="person-row" onClick={onClick}>
      <div className="person-avatar small">{name.charAt(0).toUpperCase()}</div>
      <div className="person-row-info">
        <strong>{name}</strong>
        <span>{person.email || person.role || 'Connected profile'}</span>
      </div>
      {onClick && <ArrowRight size={17} />}
    </button>
  )
}

function PageHeading({ eyebrow, title, description }) {
  return (
    <div className="page-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  )
}

function EmptyState({ icon: Icon, title, text }) {
  return (
    <div className="empty-state">
      <div className="empty-icon"><Icon size={25} /></div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  )
}

export default App

