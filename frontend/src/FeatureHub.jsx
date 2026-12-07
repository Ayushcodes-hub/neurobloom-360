import { useState } from 'react'
import {
  Brain, Eye, Heart, BookOpen, ShieldCheck, Phone,
  ExternalLink, Sparkles, Users, ClipboardList,
  Clock3, Activity, Stethoscope
} from 'lucide-react'
import './FeatureHub.css'

const games = [
  {
    id: 'pattern',
    title: 'Pattern Garden',
    category: 'memory',
    icon: Brain,
    description: 'Recognise patterns and discover what comes next.',
    skill: 'Pattern recognition',
    questions: [
      { prompt: '🌱 🌼 🌱 🌼 ?', options: ['🌱', '🌳', '🌼'], answer: 0 },
      { prompt: '🔵 🔴 🔵 🔴 ?', options: ['🟢', '🔵', '🟡'], answer: 1 },
      { prompt: '⭐ ⭐ 🌙 ⭐ ⭐ ?', options: ['🌙', '⭐', '☀️'], answer: 0 },
    ],
  },
  {
    id: 'focus',
    title: 'Focus Explorer',
    category: 'attention',
    icon: Eye,
    description: 'Look carefully and find the matching object.',
    skill: 'Visual attention',
    questions: [
      { prompt: 'Find the only apple.', options: ['🍐', '🍎', '🍊'], answer: 1 },
      { prompt: 'Find the only star.', options: ['🌙', '☀️', '⭐'], answer: 2 },
      { prompt: 'Find the only blue object.', options: ['🔴', '🔵', '🟡'], answer: 1 },
    ],
  },
  {
    id: 'emotion',
    title: 'Emotion Explorer',
    category: 'emotional-learning',
    icon: Heart,
    description: 'Explore feelings through everyday situations.',
    skill: 'Emotional vocabulary',
    questions: [
      { prompt: 'A friend shares their favourite toy. How might you feel?', options: ['Happy', 'Angry', 'Sleepy'], answer: 0 },
      { prompt: 'You lose something important. Which feeling might you have?', options: ['Excited', 'Sad', 'Hungry'], answer: 1 },
      { prompt: 'You hear a loud unexpected noise. What might you feel?', options: ['Surprised', 'Bored', 'Thirsty'], answer: 0 },
    ],
  },
  {
    id: 'story',
    title: 'Story Builder',
    category: 'language',
    icon: BookOpen,
    description: 'Think about everyday events and what happens next.',
    skill: 'Reasoning and language',
    questions: [
      { prompt: 'It starts raining. What is useful to take outside?', options: ['Umbrella', 'Sunglasses only', 'A pillow'], answer: 0 },
      { prompt: 'A plant needs water. What should you do?', options: ['Water it', 'Hide it', 'Throw it away'], answer: 0 },
      { prompt: 'You finish reading a story. What could you do next?', options: ['Talk about it', 'Forget every page', 'Tear the book'], answer: 0 },
    ],
  },
]

const emergencies = [
  { name: 'National Emergency Response', number: '112', description: 'Police, fire and urgent emergency assistance.' },
  { name: 'Child Helpline', number: '1098', description: 'Child protection and assistance.' },
  { name: 'National Ambulance Service', number: '102', description: 'Ambulance assistance.' },
  { name: 'Women Helpline', number: '181', description: 'Support for women in distress.' },
  { name: 'Tele-MANAS', number: '14416', description: 'Government mental-health support.' },
  { name: 'Disability Helpline', number: '14456', description: 'Disability-related assistance.' },
  { name: 'NIMHANS Child and Adolescent Psychiatry', number: '08026995351', description: 'Specialist department contact in Bengaluru. Not an emergency number.' },
]

const sources = [
  {
    category: 'Development and milestones',
    name: 'CDC — Learn the Signs. Act Early.',
    description: 'Developmental milestones, parent activities and guidance from 2 months to 5 years.',
    url: 'https://www.cdc.gov/act-early/',
  },
  {
    category: 'Development and milestones',
    name: 'CDC — Developmental milestone checklists',
    description: 'Age-specific developmental milestone information.',
    url: 'https://www.cdc.gov/act-early/milestones/',
  },
  {
    category: 'Medical and specialist care',
    name: 'NIMHANS — Child and Adolescent Psychiatry',
    description: 'Specialist department information and patient-care guidance in Bengaluru.',
    url: 'https://www.nimhans.ac.in/departments/child-adolescent-psychiatry',
  },
  {
    category: 'Medical and specialist care',
    name: 'NIMHANS — Child Psychiatry OPD',
    description: 'Published outpatient registration and consultation information.',
    url: 'https://www.nimhans.ac.in/patient-care/outpatient-services/child-and-adolescent-psychiatry-opd',
  },
  {
    category: 'Research and evidence',
    name: 'WHO — Nurturing Care Framework',
    description: 'Evidence-based framework for early childhood development.',
    url: 'https://www.who.int/publications/i/item/9789241514064',
  },
  {
    category: 'Research and evidence',
    name: 'WHO — Child health and development',
    description: 'Healthy growth, learning, safety and nurturing care.',
    url: 'https://www.who.int/teams/maternal-newborn-child-adolescent-health-and-ageing/child-health/healthy-growth-and-development',
  },
  {
    category: 'Mental health',
    name: 'Tele-MANAS',
    description: 'Government of India mental-health support service.',
    url: 'https://telemanas.mohfw.gov.in/',
  },
  {
    category: 'Parent support',
    name: 'Government of India — Helpline directory',
    description: 'National emergency and public-service helpline information.',
    url: 'https://www.india.gov.in/directory/helpline',
  },
]

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="feature-heading">
      <span>{eyebrow}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  )
}

export function GameLibrary({ activities = [], onComplete }) {
  const [active, setActive] = useState(null)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [chosen, setChosen] = useState(null)
  const [startedAt, setStartedAt] = useState(0)
  const [saving, setSaving] = useState(false)
  const [notice, setNotice] = useState('')

  function startGame(game) {
    setActive(game)
    setQuestionIndex(0)
    setScore(0)
    setChosen(null)
    setStartedAt(Date.now())
    setNotice('')
  }

  function chooseAnswer(index) {
    if (chosen !== null) return
    setChosen(index)
    if (index === active.questions[questionIndex].answer) {
      setScore(value => value + 1)
    }
  }

  async function nextQuestion() {
    if (questionIndex + 1 < active.questions.length) {
      setQuestionIndex(value => value + 1)
      setChosen(null)
      return
    }

    const finalScore = Math.round((score / active.questions.length) * 100)
    const duration = Math.max(1, Math.round((Date.now() - startedAt) / 1000))
    const matchingActivity = activities.find(
      item => item.category === active.category
    )

    setSaving(true)
    try {
      await onComplete({
        ...(matchingActivity || {}),
        score: finalScore,
        duration_seconds: duration,
        feedback: `${active.title}: ${score}/${active.questions.length} correct answers.`,
      })
      setNotice(`Your ${active.title} session has been saved. Great effort!`)
      setActive(null)
    } catch (error) {
      setNotice(error.message || 'The session could not be saved. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="page-stack feature-hub">
      <SectionHeading
        eyebrow="PLAY • EXPLORE • GROW"
        title="Cognitive activity studio"
        description="Short, encouraging activities that practise thinking, attention, language and emotional understanding."
      />

      <div className="feature-notice">
        <ShieldCheck size={20} />
        <p>
          These are educational activities, not clinical tests. Scores describe
          performance in this activity only. They do not measure intelligence,
          diagnose a condition or establish developmental ability.
        </p>
      </div>

      {notice && <div className="feature-success">{notice}</div>}

      {!active ? (
        <div className="feature-game-grid">
          {games.map(game => {
            const Icon = game.icon
            return (
              <article className="feature-game-card" key={game.id}>
                <div className="feature-game-icon"><Icon size={25} /></div>
                <span className="feature-tag">{game.skill}</span>
                <h2>{game.title}</h2>
                <p>{game.description}</p>
                <span className="feature-duration"><Clock3 size={14} /> 3 short rounds</span>
                <button className="feature-button" onClick={() => startGame(game)}>
                  Start activity
                </button>
              </article>
            )
          })}
        </div>
      ) : (
        <section className="feature-play-card">
          <div className="feature-play-top">
            <div>
              <span className="feature-tag">{active.skill}</span>
              <h2>{active.title}</h2>
            </div>
            <button className="feature-secondary-button" onClick={() => setActive(null)}>
              Exit activity
            </button>
          </div>

          <div className="feature-progress-track">
            <div style={{ width: `${((questionIndex + 1) / active.questions.length) * 100}%` }} />
          </div>

          <p className="feature-round">ROUND {questionIndex + 1} OF {active.questions.length}</p>
          <h3 className="feature-question">{active.questions[questionIndex].prompt}</h3>

          <div className="feature-options">
            {active.questions[questionIndex].options.map((option, index) => (
              <button
                key={index}
                className={`feature-option ${chosen === index ? (index === active.questions[questionIndex].answer ? 'correct' : 'incorrect') : ''}`}
                disabled={chosen !== null}
                onClick={() => chooseAnswer(index)}
              >
                {option}
              </button>
            ))}
          </div>

          {chosen !== null && (
            <div className="feature-answer-feedback">
              {chosen === active.questions[questionIndex].answer
                ? 'That is right! Well done.'
                : 'Good try. Every attempt is a chance to learn.'}
            </div>
          )}

          <button
            className="feature-button"
            disabled={chosen === null || saving}
            onClick={nextQuestion}
          >
            {saving ? 'Saving session…' : questionIndex === active.questions.length - 1 ? 'Finish and save' : 'Next round'}
          </button>
        </section>
      )}

      <section className="feature-offline-card">
        <h2>Play together away from the screen</h2>
        <p>Try these caregiver-led activities too:</p>
        <ul>
          <li>Play I Spy and look for objects of a chosen colour.</li>
          <li>Take turns building a block tower or simple puzzle.</li>
          <li>Read a story and ask what might happen next.</li>
          <li>Play rhyming games with familiar words.</li>
          <li>Match socks, sort toys or organise objects by shape.</li>
          <li>Take turns naming feelings in everyday situations.</li>
        </ul>
        <small>For babies and toddlers, prioritise safe, responsive, in-person play rather than screen-based games.</small>
      </section>
    </div>
  )
}

export function CareHub({ role = 'parent' }) {
  const [done, setDone] = useState([])
  const [observation, setObservation] = useState('')
  const [activeTab, setActiveTab] = useState('parent')

  const parentTasks = [
    'Spend uninterrupted time playing together.',
    'Read, tell a story or sing together.',
    'Encourage movement and safe outdoor play.',
    'Notice and celebrate the child’s efforts.',
    'Make time for rest, sleep and predictable routines.',
    'Write down questions to discuss with a qualified professional.',
  ]

  const tabs = [
    { id: 'parent', label: 'Parent toolkit' },
    { id: 'medical', label: 'Medical support' },
    { id: 'research', label: 'Research library' },
    { id: 'emergency', label: 'Emergency help' },
    { id: 'professional', label: 'Professional tools' },
  ]

  return (
    <div className="page-stack feature-hub">
      <SectionHeading
        eyebrow="CARE • KNOWLEDGE • CONNECTION"
        title="Family and care centre"
        description="Practical guidance, trusted information, emergency contacts and tools for working together."
      />

      <div className="feature-tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={activeTab === tab.id ? 'selected' : ''}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'parent' && (
        <>
          <section className="feature-panel">
            <div className="feature-panel-title">
              <Heart size={22} />
              <div>
                <h2>Daily connection checklist</h2>
                <p>Small, supportive actions for everyday family life.</p>
              </div>
            </div>
            <div className="feature-checklist">
              {parentTasks.map((task, index) => (
                <label key={task} className="feature-check-row">
                  <input
                    type="checkbox"
                    checked={done.includes(index)}
                    onChange={() => setDone(old =>
                      old.includes(index) ? old.filter(x => x !== index) : [...old, index]
                    )}
                  />
                  <span>{task}</span>
                </label>
              ))}
            </div>
            <p className="feature-muted">{done.length} of {parentTasks.length} activities completed in this visit. This checklist is not saved to the medical record.</p>
          </section>

          <section className="feature-panel">
            <div className="feature-panel-title">
              <ClipboardList size={22} />
              <div>
                <h2>Parent observation journal</h2>
                <p>Prepare neutral observations and questions for your next appointment.</p>
              </div>
            </div>
            <textarea
              className="feature-textarea"
              value={observation}
              onChange={event => setObservation(event.target.value)}
              placeholder="Example: What did I notice? When did it happen? What helped? What would I like to ask the clinician?"
              rows={5}
            />
            <button className="feature-secondary-button" onClick={() => {
              if (observation.trim()) {
                navigator.clipboard?.writeText(observation)
              }
            }}>
              Copy my notes
            </button>
            <p className="feature-muted">Notes remain in this browser session. Do not enter highly sensitive medical or identifying information on a shared device.</p>
          </section>
        </>
      )}

      {activeTab === 'medical' && (
        <div className="feature-resource-grid">
          {sources.filter(item => item.category === 'Medical and specialist care' || item.category === 'Mental health').map(item => (
            <ResourceCard key={item.name} item={item} />
          ))}
          <div className="feature-panel">
            <h2>Preparing for a medical appointment</h2>
            <ul>
              <li>Bring relevant previous reports and prescriptions.</li>
              <li>Write down your questions and observations.</li>
              <li>Share when a concern began and how often it occurs.</li>
              <li>Ask about appropriate developmental screening or assessment.</li>
              <li>Ask what follow-up and support options are available.</li>
            </ul>
            <p className="feature-muted">NeuroBloom does not provide diagnosis, prescriptions or emergency medical triage.</p>
          </div>
        </div>
      )}

      {activeTab === 'research' && (
        <div className="feature-resource-grid">
          {sources.filter(item => item.category === 'Research and evidence' || item.category === 'Development and milestones').map(item => (
            <ResourceCard key={item.name} item={item} />
          ))}
          <section className="feature-panel">
            <h2>Research integrity principles</h2>
            <ul>
              <li>Prefer systematic reviews, guidelines and peer-reviewed research.</li>
              <li>Record publication dates and the population studied.</li>
              <li>Distinguish association from causation.</li>
              <li>Do not treat game scores as clinical evidence.</li>
              <li>Keep research information separate from individual child records.</li>
            </ul>
          </section>
        </div>
      )}

      {activeTab === 'emergency' && (
        <>
          <div className="feature-emergency-banner">
            <Phone size={23} />
            <div>
              <strong>Immediate danger or serious medical emergency?</strong>
              <p>Call 112 or seek urgent help at the nearest emergency department. Do not wait for an app response.</p>
            </div>
            <a href="tel:112">Call 112</a>
          </div>
          <div className="feature-emergency-grid">
            {emergencies.map(item => (
              <article className="feature-emergency-card" key={item.number}>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                </div>
                <a href={`tel:${item.number}`} className="feature-phone-number">
                  {item.number}
                </a>
              </article>
            ))}
          </div>
          <p className="feature-muted">Numbers are provided as a directory, not as a guarantee of local availability. Verify service details where possible. NIMHANS is a specialist contact, not an emergency hotline.</p>
        </>
      )}

      {activeTab === 'professional' && (
        <>
          {role === 'therapist' || role === 'admin' ? (
            <div className="feature-resource-grid">
              <section className="feature-panel">
                <Stethoscope size={23} />
                <h2>Professional session preparation</h2>
                <ul>
                  <li>Confirm the child's identity and authorised access.</li>
                  <li>Agree on session goals with the family.</li>
                  <li>Record observable, neutral descriptions.</li>
                  <li>Use validated instruments only within professional competence.</li>
                  <li>Document consent, referrals and follow-up outside this demo checklist.</li>
                </ul>
              </section>
              <section className="feature-panel">
                <ShieldCheck size={23} />
                <h2>Safeguarding and governance</h2>
                <ul>
                  <li>Use least-privilege account permissions.</li>
                  <li>Never share child records through public links.</li>
                  <li>Escalate safeguarding concerns through appropriate local procedures.</li>
                  <li>Review resource accuracy and contact details periodically.</li>
                  <li>Do not use AI output as a clinical decision.</li>
                </ul>
              </section>
            </div>
          ) : (
            <section className="feature-panel">
              <h2>Working with your child's care team</h2>
              <p>Share observations with authorised professionals, ask questions and agree on realistic goals together.</p>
              <p>Only assigned professionals should have access to a child's protected records.</p>
            </section>
          )}
        </>
      )}

      <section className="feature-source-footer">
        <ShieldCheck size={19} />
        <p>Information is educational. Always consult qualified health professionals for individual assessment and care. In an emergency, contact local emergency services.</p>
      </section>
    </div>
  )
}

function ResourceCard({ item }) {
  return (
    <article className="feature-resource-card">
      <span>{item.category}</span>
      <h3>{item.name}</h3>
      <p>{item.description}</p>
      <a href={item.url} target="_blank" rel="noreferrer">
        Open official resource <ExternalLink size={14} />
      </a>
    </article>
  )
}
