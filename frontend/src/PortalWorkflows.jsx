
import { useEffect, useState } from 'react'
import GamePlayer from './GamePlayer'

export default function PortalWorkflows({
  client: suppliedClient,
  session,
  mode,
  view = 'family-workflow'
}) {
  const dbClient = suppliedClient
  const userId = session?.user?.id
  const isChild = mode === 'child'

  const [children, setChildren] = useState([])
  const [childId, setChildId] = useState('')
  const [assignments, setAssignments] = useState([])
  const [games, setGames] = useState([])
  const [doctors, setDoctors] = useState([])
  const [complaints, setComplaints] = useState([])
  const [messages, setMessages] = useState([])
  const [activeComplaint, setActiveComplaint] = useState(null)
  const [activeGameAssignment, setActiveGameAssignment] = useState(null)

  const [childForm, setChildForm] = useState({
    display_name: '',
    date_of_birth: '',
    sex: '',
    notes: ''
  })

  const [complaintForm, setComplaintForm] = useState({
    subject: '',
    complaint: '',
    doctor_id: ''
  })

  const [messageText, setMessageText] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)

  // --------------------------------------------------
  // LOAD PARENT / CHILD WORKSPACE
  // --------------------------------------------------

  async function loadWorkspace(preferredChildId = childId) {
    if (!userId) return

    setError('')

    try {
      // Doctors load only complaints assigned to their authenticated account.
      if (mode === 'doctor') {
        const { data: doctorComplaints, error: doctorComplaintError } = await dbClient
          .from('parent_complaints')
          .select('*')
          .eq('assigned_doctor_id', userId)
          .order('created_at', { ascending: false })

        if (doctorComplaintError) throw doctorComplaintError

        const complaintRecords = doctorComplaints || []
        const patientIds = [
          ...new Set(complaintRecords.map(item => item.child_id))
        ]

        let patientRecords = []

        if (patientIds.length) {
          const { data: patientData, error: patientError } = await dbClient
            .from('children')
            .select('id, display_name, patient_code, date_of_birth')
            .in('id', patientIds)

          if (patientError) throw patientError
          patientRecords = patientData || []
        }

        setChildren(patientRecords)
        setComplaints(complaintRecords)
        setAssignments([])
        setGames([])
        setDoctors([])

        const selectedId = patientIds.includes(preferredChildId)
          ? preferredChildId
          : (patientIds[0] || '')

        setChildId(selectedId)
        return
      }

      const { data: links, error: linkError } = await dbClient
        .from('guardian_children')
        .select('child_id')
        .eq('guardian_id', userId)

      if (linkError) throw linkError

      let ids = (links || []).map(item => item.child_id)

      // The same parent login can enter the child play portal. Resolve children
      // through the parent's guardian link, ownership, or explicit link record.
      if (!ids.length && mode === 'child') {
        const { data: ownedChildren, error: ownedError } = await dbClient
          .from('children')
          .select('id')
          .eq('created_by', userId)
        if (ownedError) throw ownedError
        ids = (ownedChildren || []).map(item => item.id)

        if (!ids.length) {
          const { data: linkedChildren, error: linkedError } = await dbClient
            .from('child_accounts')
            .select('child_id')
            .eq('linked_by', userId)
          if (linkedError) throw linkedError
          ids = (linkedChildren || []).map(item => item.child_id)
        }
      }
      if (!ids.length) {
        const { data: ownLinks, error: ownLinkError } = await dbClient
          .from('child_accounts')
          .select('child_id')
          .eq('user_id', userId)
        if (ownLinkError) throw ownLinkError
        ids = (ownLinks || []).map(item => item.child_id)
      }

      if (!ids.length) {
        setChildren([])
        setChildId('')
        setAssignments([])
        setComplaints([])
        setDoctors([])
        setGames([])
        setActiveComplaint(null)
        setMessages([])
        return
      }

      const [
        childResult,
        assignmentResult,
        complaintResult
      ] = await Promise.all([
        dbClient
          .from('children')
          .select('*')
          .in('id', ids),

        dbClient
          .from('game_assignments')
          .select('*')
          .in('child_id', ids)
          .eq('status', 'active')
          .order('created_at', { ascending: false }),

        dbClient
          .from('parent_complaints')
          .select('*')
          .in('child_id', ids)
          .order('created_at', { ascending: false })
      ])

      if (childResult.error) throw childResult.error
      if (assignmentResult.error) throw assignmentResult.error
      if (complaintResult.error) throw complaintResult.error

      const childRecords = childResult.data || []
      const assignmentRecords = assignmentResult.data || []
      const complaintRecords = complaintResult.data || []

      setChildren(childRecords)
      setAssignments(assignmentRecords)
      setComplaints(complaintRecords)

      const selectedId = ids.includes(preferredChildId)
        ? preferredChildId
        : ids[0]

      if (selectedId !== childId) {
        setChildId(selectedId)
      }

      // Load doctors for the selected child.

      const { data: doctorLinks, error: doctorError } = await dbClient
        .from('doctor_assignments')
        .select('doctor_id, child_id')
        .eq('child_id', selectedId)
        .eq('status', 'active')

      if (doctorError) throw doctorError

      const doctorIds = new Set(
        (doctorLinks || []).map(d => d.doctor_id)
      )

      complaintRecords
        .filter(c => c.child_id === selectedId)
        .forEach(c => {
          if (c.assigned_doctor_id) {
            doctorIds.add(c.assigned_doctor_id)
          }
        })

      const {
        data: doctorDetails,
        error: doctorDetailsError
      } = await dbClient.rpc('get_guardian_doctors', {
        target_child: selectedId
      })

      if (!doctorDetailsError) {
        const details = doctorDetails || []

        details.forEach(d => {
          if (d.doctor_id) doctorIds.add(d.doctor_id)
        })

        const detailIds = new Set(
          details.map(d => d.doctor_id)
        )

        const missingDoctors = [...doctorIds]
          .filter(id => !detailIds.has(id))
          .map(id => ({
            doctor_id: id,
            doctor_name: `Assigned doctor ${id.slice(0, 8)}`
          }))

        setDoctors([...details, ...missingDoctors])
      } else {
        setDoctors(
          [...doctorIds].map(id => ({
            doctor_id: id,
            doctor_name: `Assigned doctor ${id.slice(0, 8)}`
          }))
        )
      }

      // Load only games associated with actual assignments.

      const gameIds = [
        ...new Set(assignmentRecords.map(a => a.game_id))
      ]

      if (gameIds.length) {
        const { data: catalog, error: gameError } = await dbClient
          .from('game_catalog')
          .select('*')
          .in('id', gameIds)

        if (gameError) throw gameError

        setGames(catalog || [])
      } else {
        setGames([])
      }
    } catch (err) {
      setError(
        err.message || 'Unable to load family workspace.'
      )
    }
  }

  useEffect(() => {
    loadWorkspace()
  }, [userId, mode, childId])

  // --------------------------------------------------
  // LIVE PRIVATE CHAT: Realtime with polling fallback
  // --------------------------------------------------

  useEffect(() => {
    let cancelled = false
    let refreshTimer
    let channel

    async function loadMessages() {
      if (!activeComplaint?.id) {
        setMessages([])
        return
      }

      const { data, error: messageError } = await dbClient
        .from('care_messages')
        .select('*')
        .eq('complaint_id', activeComplaint.id)
        .order('created_at', { ascending: true })

      if (cancelled) return
      if (messageError) {
        setError('Chat refresh failed: ' + messageError.message)
      } else {
        setMessages(data || [])
      }
    }

    if (activeComplaint?.id) {
      loadMessages()
      channel = dbClient
        .channel(`care-chat-${activeComplaint.id}`)
        .on('postgres_changes', {
          event: 'INSERT',
          schema: 'public',
          table: 'care_messages',
          filter: `complaint_id=eq.${activeComplaint.id}`
        }, payload => {
          setMessages(current =>
            current.some(m => m.id === payload.new.id)
              ? current
              : [...current, payload.new]
          )
        })
        .subscribe()

      // Fallback if Realtime is not enabled in the Supabase publication.
      refreshTimer = window.setInterval(loadMessages, 10000)
    } else {
      setMessages([])
    }

    return () => {
      cancelled = true
      window.clearInterval(refreshTimer)
      if (channel) dbClient.removeChannel(channel)
    }
  }, [dbClient, activeComplaint?.id])
  // --------------------------------------------------
  // REGISTER CHILD
  // --------------------------------------------------

  async function addChild(e) {
    e.preventDefault()

    if (!userId) {
      setError('Please sign in again before registering a child.')
      return
    }

    if (!childForm.display_name.trim()) {
      setError("Enter the child's full name.")
      return
    }

    setBusy(true)
    setError('')
    setNotice('')

    try {
      const { data: child, error: childError } = await dbClient
        .from('children')
        .insert({
          display_name: childForm.display_name.trim(),
          date_of_birth: childForm.date_of_birth || null,
          sex: childForm.sex || null,
          notes: childForm.notes.trim() || null,
          created_by: userId
        })
        .select()
        .single()

      if (childError) throw childError

      if (!child?.id) {
        throw new Error('Child record was not returned by the database.')
      }

      const { error: linkError } = await dbClient
        .from('guardian_children')
        .insert({
          guardian_id: userId,
          child_id: child.id,
          relationship: 'parent',
          is_primary: children.length === 0
        })

      if (linkError) {
        throw new Error(
          `The child record was created, but linking failed: ${linkError.message}. Patient ID: ${child.patient_code || child.id}. Do not submit again until this record is checked.`
        )
      }

      setChildForm({
        display_name: '',
        date_of_birth: '',
        sex: '',
        notes: ''
      })

      setChildId(child.id)

      setNotice(
        'Child successfully added to your family account.'
      )

      await loadWorkspace(child.id)
    } catch (err) {
      setError(
        err.message || 'Unable to register the child.'
      )
    } finally {
      setBusy(false)
    }
  }

  // --------------------------------------------------
  // SUBMIT PARENT CONCERN
  // --------------------------------------------------

  async function submitComplaint(e) {
    e.preventDefault()

    if (!childId) {
      setError('Select a child first.')
      return
    }

    if (
      !complaintForm.subject.trim() ||
      !complaintForm.complaint.trim()
    ) {
      setError('Enter both a subject and a description.')
      return
    }

    setBusy(true)
    setError('')
    setNotice('')

    try {
      const { error: insertError } = await dbClient
        .from('parent_complaints')
        .insert({
          child_id: childId,
          submitted_by: userId,
          assigned_doctor_id:
            complaintForm.doctor_id || null,
          subject: complaintForm.subject.trim(),
          complaint: complaintForm.complaint.trim(),
          urgency: 'routine',
          status: 'submitted'
        })

      if (insertError) throw insertError

      setComplaintForm({
        subject: '',
        complaint: '',
        doctor_id: ''
      })

      setNotice(
        'Your concern has been submitted to the NeuroBloom care team.'
      )

      await loadWorkspace(childId)
    } catch (err) {
      setError(
        err.message || 'Unable to submit your concern.'
      )
    } finally {
      setBusy(false)
    }
  }

  // --------------------------------------------------
  // RELEASE DOCTOR-ASSIGNED ACTIVITY
  // --------------------------------------------------

  async function releaseActivity(id) {
    setBusy(true)
    setError('')
    setNotice('')

    try {
      const { data, error: releaseError } = await dbClient.rpc(
        'parent_release_game_assignment',
        {
          target_assignment: id
        }
      )

      if (releaseError) throw releaseError

      if (!data) {
        throw new Error(
          'This activity could not be released. Check its assignment and status.'
        )
      }

      setNotice('Activity released to the child portal.')

      await loadWorkspace(childId)
    } catch (err) {
      setError(
        err.message || 'Unable to release this activity.'
      )
    } finally {
      setBusy(false)
    }
  }

  // --------------------------------------------------
  // SEND PRIVATE MESSAGE TO ASSIGNED DOCTOR
  // --------------------------------------------------

  async function sendMessage(e) {
    e.preventDefault()

    const recipientId = mode === 'doctor'
      ? activeComplaint?.submitted_by
      : activeComplaint?.assigned_doctor_id

    if (!recipientId) {
      setError(
        mode === 'doctor'
          ? 'The parent account for this complaint could not be identified.'
          : 'This complaint has not yet been assigned to a doctor.'
      )
      return
    }

    if (
      mode === 'doctor' &&
      activeComplaint.assigned_doctor_id !== userId
    ) {
      setError('You can only reply to complaints assigned to your account.')
      return
    }

    if (!messageText.trim()) {
      setError('Enter a message first.')
      return
    }

    setBusy(true)
    setError('')
    setNotice('')

    try {
      const { error: messageError } = await dbClient
        .from('care_messages')
        .insert({
          child_id: activeComplaint.child_id,
          complaint_id: activeComplaint.id,
          doctor_id: mode === 'doctor'
            ? userId
            : activeComplaint.assigned_doctor_id,
          sender_id: userId,
          recipient_id: recipientId,
          body: messageText.trim()
        })

      if (messageError) throw messageError

      setMessageText('')

      const { data, error: fetchError } = await dbClient
        .from('care_messages')
        .select('*')
        .eq('complaint_id', activeComplaint.id)
        .order('created_at', { ascending: true })

      if (fetchError) throw fetchError

      setMessages(data || [])

      setNotice('Your message was sent successfully.')
    } catch (err) {
      setError(
        'Message delivery failed: ' + (err.message || 'Unknown error') + (err.code ? ' [Code: ' + err.code + ']' : '')
      )
    } finally {
      setBusy(false)
    }
  }

  // --------------------------------------------------
  // DERIVED WORKSPACE DATA
  // --------------------------------------------------

  const selectedChild = children.find(
    child => child.id === childId
  )

  const childAssignments = assignments.filter(
    assignment =>
      assignment.child_id === childId &&
      (!isChild || Boolean(assignment.parent_released_at))
  )

  const childComplaints = complaints.filter(
    complaint => complaint.child_id === childId
  )

  const releasedCount = assignments.filter(
    assignment =>
      assignment.child_id === childId &&
      Boolean(assignment.parent_released_at)
  ).length

  // --------------------------------------------------
  // USER INTERFACE
  // --------------------------------------------------

  if (isChild && activeGameAssignment) {
    const activeGame = games.find(item => item.id === activeGameAssignment.game_id)
    if (!activeGame) {
      return <main className="page-content child-world"><section className="panel"><p>This activity is not available right now.</p><button type="button" className="primary" onClick={() => setActiveGameAssignment(null)}>Back to activities</button></section></main>
    }
    return <main className="page-content portal-workspace child-world"><GamePlayer client={dbClient} assignment={activeGameAssignment} game={activeGame} childId={childId} onExit={() => setActiveGameAssignment(null)} /></main>
  }

  return (
    <main className={`page-content portal-workspace ${isChild ? 'child-world' : mode === 'doctor' ? 'doctor-workspace' : 'parent-workspace'}`}>

      <div className="section-toolbar">
        <div>
          <h2>
            {mode === 'doctor'
              ? 'Parent conversations'
              : view === 'patients'
                ? 'My children'
              : view === 'games'
                ? (isChild ? 'My activities' : 'Assigned activities')
                : view === 'contact-care'
                  ? 'Contact care team'
                  : isChild
                    ? 'Welcome to your activity world'
                    : 'Family care centre'}
          </h2>

          <p>
            {mode === 'doctor'
              ? 'Review assigned family concerns and communicate privately with parents.'
              : isChild
                ? 'Your activities appear here after your parent releases them.'
                : 'Manage your family care and communicate with your assigned doctor.'}
          </p>
        </div>
      </div>

      {isChild && view !== 'contact-care' && (
        <section className="kid-welcome">
          <div><span className="kid-kicker">WELCOME TO YOUR PLAY WORLD</span><h2>Ready for a little adventure?</h2><p>Choose one of the activities your family has made ready for you. There is no rush — have fun and take breaks.</p></div>
          <div className="kid-welcome-art" aria-hidden="true">🌈 ⭐ 🧩</div>
        </section>
      )}

      {error && (
        <div className="notice warning">
          {error}
        </div>
      )}

      {notice && (
        <div className="notice">
          {notice}
        </div>
      )}

      {/* CHILD SELECTOR */}

      {(mode === 'parent' || isChild) && children.length > 0 && (
        <section className="panel">
          <label>
            {isChild ? 'Choose your child profile' : 'Selected child'}

            <select
              value={childId}
              onChange={e => {
                setChildId(e.target.value)
                setActiveGameAssignment(null)
                setActiveComplaint(null)
                setMessages([])
                setError('')
                setNotice('')
              }}
            >
              {children.map(child => (
                <option
                  key={child.id}
                  value={child.id}
                >
                  {child.display_name}
                </option>
              ))}
            </select>
          </label>
        </section>
      )}

      {/* DOCTOR PARENT-COMPLAINT INBOX */}

      {mode === 'doctor' && (
        <>
          <section className="panel">
            <h3>Assigned parent concerns</h3>

            {complaints.length === 0 && (
              <p>
                No complaints are currently assigned to your account.
                New complaints will appear here after you claim them.
              </p>
            )}

            {complaints.map(complaint => {
              const patient = children.find(
                item => item.id === complaint.child_id
              )

              return (
                <article className="record-row" key={complaint.id}>
                  <div>
                    <strong>{complaint.subject}</strong>
                    <span>
                      Patient: {patient?.display_name || 'Patient record'}
                    </span>
                    <span>
                      Patient ID: {patient?.patient_code || 'Unavailable'}
                    </span>
                    <span>Status: {complaint.status}</span>
                    <p>{complaint.complaint}</p>
                  </div>

                  <button
                    className="small-button"
                    type="button"
                    onClick={() => {
                      setActiveComplaint(complaint)
                      setMessageText('')
                      setError('')
                      setNotice('')
                    }}
                  >
                    Open conversation
                  </button>
                </article>
              )
            })}
          </section>

          {activeComplaint && (
            <section className="panel">
              <h3>
                Private conversation — {activeComplaint.subject}
              </h3>

              <p>
                Patient: {
                  children.find(
                    item => item.id === activeComplaint.child_id
                  )?.display_name || 'Patient'
                }
              </p>

              <div className="chat-thread" style={{ maxHeight: 360, overflowY: 'auto' }}>
                {messages.map(message => (
                  <article className={`chat-bubble ${message.sender_id === userId ? 'mine' : 'theirs'}`} key={message.id}>
                    <div>
                      <strong>
                        {message.sender_id === userId
                          ? 'You'
                          : 'Parent / Guardian'}
                      </strong>
                      <p>{message.body}</p>
                      <small>
                        {new Date(message.created_at).toLocaleString()}
                      </small>
                    </div>
                  </article>
                ))}

                {messages.length === 0 && (
                  <p>No messages yet. You can send the first reply.</p>
                )}
              </div>

              <form onSubmit={sendMessage}>
                <label>
                  Reply to parent
                  <textarea
                    required
                    rows="4"
                    value={messageText}
                    onChange={e => setMessageText(e.target.value)}
                    placeholder="Write a private response to the parent..."
                  />
                </label>

                <button
                  className="primary"
                  type="submit"
                  disabled={busy}
                >
                  {busy ? 'Sending...' : 'Send reply'}
                </button>
              </form>
            </section>
          )}
        </>
      )}

      {/* MY CHILDREN */}

      {!isChild && view === 'patients' && (
        <>
          <section className="panel">
            <h3>Add a child to your family</h3>

            <p className="muted">
              Parents and guardians can register their child here.
              A doctor can subsequently be assigned to the child's care.
            </p>

            <form
              className="form-panel"
              onSubmit={addChild}
            >
              <label>
                Child's full name

                <input
                  required
                  value={childForm.display_name}
                  onChange={e =>
                    setChildForm({
                      ...childForm,
                      display_name: e.target.value
                    })
                  }
                />
              </label>

              <div className="form-row">
                <label>
                  Date of birth

                  <input
                    type="date"
                    value={childForm.date_of_birth}
                    onChange={e =>
                      setChildForm({
                        ...childForm,
                        date_of_birth: e.target.value
                      })
                    }
                  />
                </label>

                <label>
                  Sex (optional)

                  <select
                    value={childForm.sex}
                    onChange={e =>
                      setChildForm({
                        ...childForm,
                        sex: e.target.value
                      })
                    }
                  >
                    <option value="">Not specified</option>
                    <option value="female">Female</option>
                    <option value="male">Male</option>
                    <option value="other">Other</option>
                    <option value="prefer_not_to_say">
                      Prefer not to say
                    </option>
                  </select>
                </label>
              </div>

              <label>
                Additional notes (optional)

                <textarea
                  value={childForm.notes}
                  onChange={e =>
                    setChildForm({
                      ...childForm,
                      notes: e.target.value
                    })
                  }
                />
              </label>

              <button
                className="primary"
                disabled={busy}
                type="submit"
              >
                {busy ? 'Adding child...' : 'Add child'}
              </button>
            </form>
          </section>

          <section className="panel">
            <h3>My children</h3>

            {children.length === 0 ? (
              <p>
                No children linked yet. Use the form above to add your child.
              </p>
            ) : (
              children.map(child => (
                <article
                  className="record-row"
                  key={child.id}
                >
                  <div>
                    <strong>{child.display_name}</strong>

                    <span>
                      Patient ID: {child.patient_code || child.id}
                    </span>

                    <span>
                      Date of birth: {child.date_of_birth || 'Not provided'}
                    </span>
                  </div>
                </article>
              ))
            )}
          </section>
        </>
      )}

      {/* ASSIGNED ACTIVITIES */}

      {view === 'games' && (
        <section className="panel">
          <h3>
            {isChild
              ? 'Activities released for you'
              : 'Doctor-assigned activities'}
          </h3>

          {childAssignments.length === 0 && (
            <p>
              {isChild
                ? 'No activities have been released yet. Your parent will let you know when one is ready!'
                : 'No activities have been assigned by a doctor for this child yet. The activity catalogue is not available here.'}
            </p>
          )}

          <div className="game-grid">
            {childAssignments.map(assignment => {
              const game = games.find(
                item => item.id === assignment.game_id
              )

              return (
                <article
                  className="game-card"
                  key={assignment.id}
                >
                  <span className="game-category">
                    {isChild ? '✨ YOUR QUEST' : (game?.skill_category || 'Activity')}
                  </span>

                  <h3>
                    {isChild ? ('🌟 ' + (game?.name || 'Your special activity')) : (game?.name || 'Assigned activity')}
                  </h3>

                  <p>
                    {game?.description || assignment.instructions}
                  </p>

                  <p>
                    Difficulty: {assignment.difficulty || 'Beginner'}
                  </p>

                  {isChild ? (
                    <div className="child-game-launch">
                      <span className="kid-ready">Ready for you! 🌟</span>
                      <button type="button" className="primary child-play-button" onClick={() => setActiveGameAssignment(assignment)}>Play this game <span aria-hidden="true">→</span></button>
                    </div>
                  ) : assignment.parent_released_at ? (
                    <span className="status-label active">
                      Released to child
                    </span>
                  ) : (
                    <button
                      className="primary"
                      type="button"
                      disabled={busy}
                      onClick={() => releaseActivity(assignment.id)}
                    >
                      Release to child
                    </button>
                  )}
                </article>
              )
            })}
          </div>
        </section>
      )}

      {/* CONTACT CARE TEAM */}

      {!isChild && view === 'contact-care' && (
        <>
          <section className="panel">
            <h3>Doctors assigned to your child</h3>

            {doctors.length === 0 ? (
              <p>
                No doctor has been assigned to this child yet.
                You can still submit a concern to any available doctor below.
              </p>
            ) : (
              doctors.map(doctor => (
                <article
                  className="record-row"
                  key={doctor.doctor_id}
                >
                  <div>
                    <strong>
                      {doctor.doctor_name || 'Assigned doctor'}
                    </strong>

                    <span>
                      Assigned care professional
                    </span>
                  </div>
                </article>
              ))
            )}
          </section>

          <section className="panel">
            <h3>Contact a doctor / Submit a concern</h3>

            <form
              className="form-panel"
              onSubmit={submitComplaint}
            >
              <label>
                Subject

                <input
                  required
                  value={complaintForm.subject}
                  onChange={e =>
                    setComplaintForm({
                      ...complaintForm,
                      subject: e.target.value
                    })
                  }
                />
              </label>

              <label>
                Describe your concern

                <textarea
                  required
                  rows="4"
                  value={complaintForm.complaint}
                  onChange={e =>
                    setComplaintForm({
                      ...complaintForm,
                      complaint: e.target.value
                    })
                  }
                />
              </label>

              <label>
                Choose a doctor

                <select
                  value={complaintForm.doctor_id}
                  onChange={e =>
                    setComplaintForm({
                      ...complaintForm,
                      doctor_id: e.target.value
                    })
                  }
                >
                  <option value="">
                    Any available doctor
                  </option>

                  {doctors.map(doctor => (
                    <option
                      key={doctor.doctor_id}
                      value={doctor.doctor_id}
                    >
                      {doctor.doctor_name ||
                        `Assigned doctor ${doctor.doctor_id.slice(0, 8)}`}
                    </option>
                  ))}
                </select>
              </label>

              <button
                className="primary"
                type="submit"
                disabled={busy}
              >
                {busy ? 'Submitting...' : 'Submit to care team'}
              </button>
            </form>
          </section>

          <section className="panel">
            <h3>Your concerns and private conversations</h3>

            {childComplaints.length === 0 && (
              <p>No concerns submitted yet.</p>
            )}

            {childComplaints.map(complaint => (
              <article
                className="record-row"
                key={complaint.id}
              >
                <div>
                  <strong>{complaint.subject}</strong>

                  <span>
                    Status: {complaint.status}
                  </span>

                  <span>
                    {complaint.assigned_doctor_id
                      ? 'Doctor assigned'
                      : 'Waiting for doctor assignment'}
                  </span>
                </div>

                {complaint.assigned_doctor_id && (
                  <button
                    className="small-button"
                    type="button"
                    onClick={() => setActiveComplaint(complaint)}
                  >
                    Open private conversation
                  </button>
                )}
              </article>
            ))}
          </section>

          {activeComplaint && (
            <section className="panel">
              <h3>
                Private conversation — {activeComplaint.subject}
              </h3>

              <div
                style={{
                  maxHeight: 320,
                  overflowY: 'auto'
                }}
              >
                {messages.map(message => (
                  <article
                    key={message.id}
                    className={`chat-bubble ${message.sender_id === userId ? 'mine' : 'theirs'}`}
                  >
                    <div>
                      <strong>
                        {message.sender_id === userId
                          ? 'You'
                          : mode === 'doctor'
                            ? 'Parent / Guardian'
                            : 'Doctor'}
                      </strong>

                      <p>{message.body}</p>

                      <small>
                        {new Date(message.created_at).toLocaleString()}
                      </small>
                    </div>
                  </article>
                ))}

                {messages.length === 0 && (
                  <p>
                    No messages yet. Start the conversation below.
                  </p>
                )}
              </div>

              <form onSubmit={sendMessage}>
                <label>
                  Message

                  <textarea
                    required
                    value={messageText}
                    onChange={e => setMessageText(e.target.value)}
                  />
                </label>

                <button
                  className="primary"
                  type="submit"
                  disabled={busy}
                >
                  {busy ? 'Sending...' : 'Send message'}
                </button>
              </form>
            </section>
          )}
        </>
      )}

      {/* FAMILY CARE CENTRE */}

      {mode !== 'doctor' && view === 'family-workflow' && (
        <section className="panel">
          <h3>Welcome to NeuroBloom</h3>

          <p>
            Family care for {selectedChild?.display_name || 'your child'}.
          </p>

          <p>
            Registered children: {children.length}
          </p>

          <p>
            Doctor-assigned activities:{' '}
            {assignments.filter(
              a => a.child_id === childId
            ).length}
          </p>

          <p>
            Activities released to child: {releasedCount}
          </p>

          <p>
            Open concerns:{' '}
            {childComplaints.filter(
              c => !['closed', 'completed'].includes(c.status)
            ).length}
          </p>

          <p>
            Use My children to register your child, Assigned activities
            to release doctor-prescribed activities, and Contact care
            team to reach your doctor.
          </p>
        </section>
      )}

    </main>
  )
}




