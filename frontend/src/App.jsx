import { useEffect, useMemo, useState } from 'react'
import { createClient } from '@supabase/supabase-js'
import {
  Activity, ShieldCheck, Users, ClipboardList, Gamepad2, CalendarDays,
  FileText, BookOpen, Settings, LogOut, Search, Plus, RefreshCw,
  AlertTriangle, CheckCircle2, Clock, Stethoscope, UserRound,
  HeartPulse, ChartNoAxesCombined, ExternalLink, Menu, X, Save,
  ChevronRight, Shield, Pill, ClipboardCheck, Building2
} from 'lucide-react'
import './App.css'
import PortalWorkflows from './PortalWorkflows'

import AnalyticsDashboard from './AnalyticsDashboard'
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

const supabase = SUPABASE_URL && SUPABASE_KEY
  ? createClient(SUPABASE_URL, SUPABASE_KEY)
  : null

const resources = [
  {
    region: 'India',
    name: 'National Medical Commission',
    description: 'Professional ethics, medical registration and practitioner guidance.',
    url: 'https://www.nmc.org.in/'
  },
  {
    region: 'India',
    name: 'Telemedicine Practice Guidelines',
    description: 'Guidance for consent, professional judgment and teleconsultation records.',
    url: 'https://www.mohfw.gov.in/'
  },
  {
    region: 'India',
    name: 'NIMHANS',
    description: 'National mental-health and neuroscience institution and resources.',
    url: 'https://nimhans.ac.in/'
  },
  {
    region: 'USA',
    name: 'CDC Developmental Milestones',
    description: 'Developmental monitoring resources. Milestones are not diagnostic tests.',
    url: 'https://www.cdc.gov/act-early/milestones/'
  },
  {
    region: 'USA',
    name: 'CDC Child Development',
    description: 'Child development, developmental monitoring and family resources.',
    url: 'https://www.cdc.gov/child-development/'
  },
  {
    region: 'USA',
    name: 'NIMH',
    description: 'Mental health information, research and support resources.',
    url: 'https://www.nimh.nih.gov/'
  },
  {
    region: 'USA',
    name: 'HHS HIPAA Security',
    description: 'Security Rule information for protecting electronic health information.',
    url: 'https://www.hhs.gov/hipaa/for-professionals/security/'
  },
  {
    region: 'International',
    name: 'WHO',
    description: 'International child development and mental health resources.',
    url: 'https://www.who.int/health-topics/child-health'
  }
]

const navigation = [
  { id: 'overview', label: 'Overview', icon: Activity },
  { id: 'patients', label: 'Patients', icon: Users },
  { id: 'complaints', label: 'Parent complaint inbox', icon: FileText },
  { id: 'assessments', label: 'Assessments', icon: ClipboardCheck },
  { id: 'careplans', label: 'Care plans', icon: ClipboardList },
  { id: 'prescriptions', label: 'Prescriptions', icon: Pill },
  { id: 'games', label: 'Game catalogue', icon: Gamepad2 },
  { id: 'assignments', label: 'Game assignments', icon: ClipboardList },
  { id: 'appointments', label: 'Appointments', icon: CalendarDays },
  { id: 'referrals', label: 'Referrals', icon: ExternalLink },
  { id: 'reports', label: 'Progress reports', icon: ChartNoAxesCombined },
  { id: 'analytics', label: 'Analytics dashboard', icon: ChartNoAxesCombined },
  { id: 'doctor-inbox', label: 'Assigned conversations', icon: FileText },
  { id: 'resources', label: 'Clinical resources', icon: BookOpen }
]

const adminNavigation = [
  { id: 'admin-patients', label: 'Register and assign patients', icon: Plus },
  { id: 'admin-doctors', label: 'Doctor verification', icon: ShieldCheck },
  { id: 'admin-users', label: 'User management', icon: Users },
  { id: 'admin-audit', label: 'Audit logs', icon: Shield },
  { id: 'admin-games', label: 'Game catalogue control', icon: Settings }
]

const parentNavigation = [
  { id: 'overview', label: 'Family overview', icon: Activity },
  { id: 'patients', label: 'My children', icon: Users },
  { id: 'games', label: 'Assigned activities', icon: Gamepad2 },
  { id: 'appointments', label: 'Appointments', icon: CalendarDays },
  { id: 'careplans', label: 'Care plans', icon: ClipboardList },
  { id: 'prescriptions', label: 'Prescriptions', icon: Pill },
  { id: 'reports', label: 'Progress reports', icon: ChartNoAxesCombined },
  { id: 'analytics', label: 'Analytics dashboard', icon: ChartNoAxesCombined },
  { id: 'contact-care', label: 'Contact care team', icon: HeartPulse },
  { id: 'resources', label: 'Family safety resources', icon: BookOpen },
  { id: 'family-workflow', label: 'Family care centre', icon: Stethoscope }
]

const childNavigation = [
  { id: 'overview', label: 'Welcome', icon: Activity },
  { id: 'games', label: 'My activities', icon: Gamepad2 }
]

const emptyForm = {
  child_id: '',
  title: '',
  instructions: '',
  start_date: '',
  review_date: ''
}

function App() {
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [authMode, setAuthMode] = useState('login')
  const [authRole, setAuthRole] = useState('parent')
  const [portalMode, setPortalMode] = useState(() => localStorage.getItem('neurobloom-portal') || 'parent')
  const [doctorApplication, setDoctorApplication] = useState({
    legal_name: '',
    qualification: '',
    registration_number: '',
    medical_council: '',
    jurisdiction: 'India'
  })
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [authError, setAuthError] = useState('')
  const [page, setPage] = useState('overview')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [patients, setPatients] = useState([])
  const [games, setGames] = useState([])
  const [assignments, setAssignments] = useState([])
  const [appointments, setAppointments] = useState([])
  const [complaints, setComplaints] = useState([])
  const [reports, setReports] = useState([])
  const [carePlans, setCarePlans] = useState([])
  const [assessments, setAssessments] = useState([])
  const [prescriptions, setPrescriptions] = useState([])
  const [referrals, setReferrals] = useState([])
  const [doctorVerifications, setDoctorVerifications] = useState([])
  const [users, setUsers] = useState([])
  const [auditLogs, setAuditLogs] = useState([])
  const [verifiedDoctors, setVerifiedDoctors] = useState([])
  const [parentAccounts, setParentAccounts] = useState([])
  const [childAccounts, setChildAccounts] = useState([])
  const [linkedChildId, setLinkedChildId] = useState('')
  const [childLinkSelections, setChildLinkSelections] = useState({})
  const [complaintForm, setComplaintForm] = useState({
    child_id: '',
    subject: '',
    complaint: '',
    onset_date: '',
    urgency: 'routine'
  })
  const [patientForm, setPatientForm] = useState({
    display_name: '',
    date_of_birth: '',
    sex: '',
    notes: '',
    guardian_id: '',
    doctor_id: ''
  })
  const [search, setSearch] = useState('')
  const [selectedPatient, setSelectedPatient] = useState('')
  const [selectedGame, setSelectedGame] = useState('')
  const [assignmentForm, setAssignmentForm] = useState({
    child_id: '',
    game_id: '',
    care_plan_id: '',
    instructions: '',
    difficulty: 'beginner',
    sessions_per_week: 3,
    session_limit_minutes: 15,
    start_date: '',
    end_date: ''
  })
  const [clinicalForm, setClinicalForm] = useState({
    child_id: '',
    presenting_history: '',
    developmental_history: '',
    examination_notes: '',
    clinical_findings: '',
    clinician_assessment: '',
    differential_considerations: '',
    limitations: '',
    follow_up_plan: ''
  })
  const [planForm, setPlanForm] = useState(emptyForm)
  const [prescriptionForm, setPrescriptionForm] = useState({
    child_id: '',
    care_plan_id: '',
    prescription_type: 'activity',
    title: '',
    instructions: '',
    medication_name: '',
    dosage: '',
    route: '',
    frequency: '',
    duration: ''
  })
  const [appointmentForm, setAppointmentForm] = useState({
    child_id: '',
    scheduled_at: '',
    appointment_type: 'follow_up',
    priority: 'routine',
    notes: ''
  })
  const [referralForm, setReferralForm] = useState({
    child_id: '',
    specialty: '',
    reason: '',
    destination: ''
  })

  const isAdmin = profile?.role === 'administrator'
  const isDoctor = profile?.role === 'doctor'
  const isParent = profile?.role === 'parent' && portalMode === 'parent'
  const isChild = profile?.role === 'child' || (profile?.role === 'parent' && portalMode === 'child')
  const isActive = profile?.account_status === 'active'

  useEffect(() => {
    if (!supabase) {
      setLoading(false)
      return
    }

    let alive = true

    supabase.auth.getSession().then(({ data, error }) => {
      if (!alive) return
      if (error) setAuthError(error.message)
      setSession(data?.session ?? null)
      if (!data?.session) setLoading(false)
    })

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, nextSession) => {
        setSession(nextSession)
        if (!nextSession) {
          setProfile(null)
          setLoading(false)
        }
      }
    )

    return () => {
      alive = false
      listener.subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (session?.user) loadProfile()
  }, [session?.user?.id])

  useEffect(() => {
    if (profile && isActive) loadWorkspace()
  }, [profile?.id, profile?.account_status, profile?.role, portalMode])

  async function loadProfile() {
    setLoading(true)
    setAuthError('')

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', session.user.id)
      .single()

    if (error) {
      setAuthError(
        'Unable to read your profile. Check the profiles SELECT policy in Supabase. ' +
        error.message
      )
      setLoading(false)
      return
    }

    setProfile(data)
    setLoading(false)
  }

  async function loadWorkspace() {
    setBusy(true)
    setMessage('')

    try {
      const tasks = []
      const add = (key, query) => tasks.push([key, query])

      if (isAdmin) {
        add('games', () => supabase.from('game_catalog').select('*').order('skill_category').order('name'))
        add('patients', () => supabase.from('children').select('*').order('created_at', { ascending: false }).limit(200))
        add('users', () => supabase.from('profiles').select('*').order('created_at', { ascending: false }).limit(200))
        add('doctorVerifications', () => supabase.from('doctor_verifications').select('*').order('created_at', { ascending: false }))
        add('auditLogs', () => supabase.from('audit_logs').select('*').order('created_at', { ascending: false }).limit(200))
        add('parentAccounts', () => supabase.from('profiles').select('id, full_name, email').eq('role', 'parent').eq('account_status', 'active').order('full_name'))
        add('verifiedDoctors', () => supabase.from('profiles').select('id, full_name, email').eq('role', 'doctor').eq('account_status', 'active').order('full_name'))
        add('childAccounts', () => supabase.from('child_accounts').select('*'))
      } else if (isDoctor) {
        add('games', () => supabase.from('game_catalog').select('*').eq('is_published', true).order('skill_category').order('name'))
        add('patients', () => supabase.from('children').select('*').order('created_at', { ascending: false }).limit(200))
        add('appointments', () => supabase.from('appointments').select('*').order('scheduled_at', { ascending: true }).limit(100))
        add('complaints', () => supabase.from('parent_complaints').select('*').order('created_at', { ascending: false }).limit(100))
        add('reports', () => supabase.from('progress_reports').select('*').order('created_at', { ascending: false }).limit(100))
        add('assessments', () => supabase.from('clinical_assessments').select('*').order('created_at', { ascending: false }).limit(100))
        add('carePlans', () => supabase.from('care_plans').select('*').order('created_at', { ascending: false }).limit(100))
        add('prescriptions', () => supabase.from('prescriptions').select('*').order('created_at', { ascending: false }).limit(100))
        add('assignments', () => supabase.from('game_assignments').select('*').order('created_at', { ascending: false }).limit(100))
        add('referrals', () => supabase.from('referrals').select('*').order('created_at', { ascending: false }).limit(100))
      } else if (isParent) {
        add('patients', () => supabase.from('children').select('*').order('created_at', { ascending: false }))
        add('games', () => supabase.from('game_catalog').select('*').eq('is_published', true).order('name'))
        add('appointments', () => supabase.from('appointments').select('*').order('scheduled_at', { ascending: true }).limit(100))
        add('complaints', () => supabase.from('parent_complaints').select('*').order('created_at', { ascending: false }).limit(100))
        add('reports', () => supabase.from('game_sessions').select('id, child_id, game_id, started_at, completed_at, duration_seconds, attempts, correct_responses, hints_used, completion_status, game_catalog(name)').order('started_at', { ascending: false }).limit(100))
        add('carePlans', () => supabase.from('care_plans').select('*').order('created_at', { ascending: false }).limit(100))
        add('prescriptions', () => supabase.from('prescriptions').select('*').order('created_at', { ascending: false }).limit(100))
        add('assignments', () => supabase.from('game_assignments').select('*').order('created_at', { ascending: false }).limit(100))
      } else if (isChild) {
        const { data: guardianLinks, error: guardianLinkError } = await supabase
          .from('guardian_children')
          .select('child_id')
          .eq('guardian_id', session.user.id)

        if (guardianLinkError) throw new Error('Unable to load your child profiles: ' + guardianLinkError.message)

        let childIds = (guardianLinks || []).map(link => link.child_id)
        if (!childIds.length && profile?.role === 'parent') {
          const { data: ownedChildren, error: ownedError } = await supabase
            .from('children')
            .select('id')
            .eq('created_by', session.user.id)
          if (ownedError) throw new Error('Unable to load child profiles: ' + ownedError.message)
          childIds = (ownedChildren || []).map(child => child.id)

          if (!childIds.length) {
            const { data: linkedByParent, error: linkedByError } = await supabase
              .from('child_accounts')
              .select('child_id')
              .eq('linked_by', session.user.id)
            if (linkedByError) throw new Error('Unable to load linked child profiles: ' + linkedByError.message)
            childIds = (linkedByParent || []).map(link => link.child_id)
          }
        }
        if (!childIds.length && profile?.role === 'child') {
          const { data: childLinks, error: childLinkError } = await supabase
            .from('child_accounts')
            .select('child_id')
            .eq('user_id', session.user.id)
          if (childLinkError) throw new Error('Unable to load child account link: ' + childLinkError.message)
          childIds = (childLinks || []).map(link => link.child_id)
        }

        const childId = childIds[0] || ''
        setLinkedChildId(childId)

        if (childIds.length) {
          add('patients', () => supabase.from('children').select('*').in('id', childIds))
          add('assignments', () => supabase.from('game_assignments').select('*').in('child_id', childIds).order('created_at', { ascending: false }))
          add('games', () => supabase.from('game_catalog').select('*').eq('is_published', true).order('name'))
        } else {
          setPatients([])
          setAssignments([])
          setGames([])
        }
      }

      const results = await Promise.all(
        tasks.map(async ([key, query]) => [key, await query()])
      )

      const setters = {
        games: setGames,
        appointments: setAppointments,
        complaints: setComplaints,
        reports: setReports,
        assessments: setAssessments,
        carePlans: setCarePlans,
        prescriptions: setPrescriptions,
        assignments: setAssignments,
        referrals: setReferrals,
        users: setUsers,
        doctorVerifications: setDoctorVerifications,
        auditLogs: setAuditLogs,
        patients: setPatients,
        parentAccounts: setParentAccounts,
        verifiedDoctors: setVerifiedDoctors,
        childAccounts: setChildAccounts
      }

      const failures = []
      for (const [key, result] of results) {
        if (result.error) {
          failures.push(`${key}: ${result.error.message}`)
        } else {
          setters[key]?.(result.data ?? [])
        }
      }

      if (failures.length) {
        setMessage('Some sections could not load: ' + failures.join(' | '))
      }
    } catch (error) {
      setMessage(error.message || 'Unable to load workspace data.')
    } finally {
      setBusy(false)
    }
  }

  async function claimComplaint(complaintId) {
    if (!complaintId || busy) return

    setBusy(true)
    setMessage('')

    try {
      const { data, error } = await supabase.rpc(
        'claim_parent_complaint',
        { target_complaint: complaintId }
      )

      if (error) throw error

      if (data !== true) {
        setMessage('This complaint has already been claimed or is no longer available.')
        await loadWorkspace()
        return
      }

      await loadWorkspace()
      setMessage('Complaint claimed successfully. The patient is now available in your Patients workspace.')
      setPage('patients')
    } catch (error) {
      setMessage('Unable to claim complaint: ' + error.message)
    } finally {
      setBusy(false)
    }
  }

  async function signIn(event) {
    event.preventDefault()
    setAuthError('')
    setBusy(true)

    const { data, error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setAuthError(error.message)
      setBusy(false)
      return
    }

    const { data: account, error: profileError } = await supabase
      .from('profiles')
      .select('role, account_status')
      .eq('id', data.user.id)
      .single()

    if (profileError) {
      setAuthError('Unable to verify account role: ' + profileError.message)
      await supabase.auth.signOut()
      setBusy(false)
      return
    }

    // An unverified Doctor applicant remains a parent-role account until approval.
    const doctorApplicant = authRole === 'doctor' && account.role === 'parent'
    const sharedChildPortal = authRole === 'child' && account.role === 'parent'

    if (sharedChildPortal) {
      const { data: links, error: linkError } = await supabase
        .from('guardian_children').select('child_id').eq('guardian_id', data.user.id)
      if (linkError || !links?.length) {
        await supabase.auth.signOut()
        setAuthError(linkError?.message || 'No child is linked to this parent account yet.')
        setBusy(false)
        return
      }
      setPortalMode('child')
      localStorage.setItem('neurobloom-portal', 'child')
      setPage('games')
    } else {
      setPortalMode(account.role)
      localStorage.setItem('neurobloom-portal', account.role)
    }

    if (account.role !== authRole && !doctorApplicant && !sharedChildPortal) {
      await supabase.auth.signOut()
      setAuthError(
        `This account is registered as ${account.role}. Select the matching sign-in role.`
      )
      setBusy(false)
      return
    }

    setBusy(false)
  }

  async function signUp(event) {
    event.preventDefault()
    setAuthError('')

    if (!['parent', 'doctor'].includes(authRole)) {
      setAuthError(
        authRole === 'administrator'
          ? 'Administrator accounts can only be created or authorized by an existing administrator.'
          : 'Child accounts must be created and linked by a parent or legal guardian.'
      )
      return
    }

    setBusy(true)

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          requested_workspace: authRole
        }
      }
    })

    if (error) {
      setAuthError(error.message)
    } else if (authRole === 'doctor') {
      setAuthError(
        'Doctor account registered. Verify your email, then sign in using Doctor. Your account remains restricted until an administrator verifies your professional credentials.'
      )
    } else {
      setAuthError(
        'Parent account registered. Verify your email if confirmation is enabled, then sign in as Parent.'
      )
    }

    setBusy(false)
  }

  async function submitDoctorApplication(event) {
    event.preventDefault()
    setAuthError('')

    if (!session?.user?.id) {
      setAuthError('Please sign in before submitting your Doctor application.')
      return
    }

    if (
      !doctorApplication.legal_name.trim() ||
      !doctorApplication.qualification.trim() ||
      !doctorApplication.registration_number.trim() ||
      !doctorApplication.medical_council.trim() ||
      !doctorApplication.jurisdiction.trim()
    ) {
      setAuthError('Complete every professional credential field.')
      return
    }

    setBusy(true)

    const { error } = await supabase
      .from('doctor_verifications')
      .insert({
        doctor_id: session.user.id,
        legal_name: doctorApplication.legal_name.trim(),
        qualification: doctorApplication.qualification.trim(),
        registration_number: doctorApplication.registration_number.trim(),
        medical_council: doctorApplication.medical_council.trim(),
        jurisdiction: doctorApplication.jurisdiction.trim(),
        verification_status: 'pending',
        verified_by: null
      })

    if (error) {
      setAuthError(
        error.code === '23505'
          ? 'A Doctor verification application already exists for this account. Contact the administrator for its status.'
          : 'Application could not be submitted: ' + error.message
      )
    } else {
      setAuthError(
        'Doctor verification application submitted. Your account will remain restricted until the administrator verifies your credentials.'
      )
      setDoctorApplication({
        legal_name: '',
        qualification: '',
        registration_number: '',
        medical_council: '',
        jurisdiction: 'India'
      })
    }

    setBusy(false)
  }

  async function registerPatient(event) {
    event.preventDefault()
    if (!patientForm.display_name.trim() || !patientForm.guardian_id) {
      setMessage("Enter the child's name and select a parent or guardian.")
      return
    }

    setBusy(true)
    setMessage('')

    try {
      const { data: child, error: childError } = await supabase
        .from('children')
        .insert({
          display_name: patientForm.display_name.trim(),
          date_of_birth: patientForm.date_of_birth || null,
          sex: patientForm.sex || null,
          notes: patientForm.notes.trim() || null,
          created_by: session.user.id
        })
        .select()
        .single()

      if (childError) throw childError

      const { error: guardianError } = await supabase
        .from('guardian_children')
        .insert({
          guardian_id: patientForm.guardian_id,
          child_id: child.id,
          relationship: 'parent',
          is_primary: true
        })

      if (guardianError) {
        setMessage('Patient created with ID ' + child.patient_code +
          ', but guardian linking failed: ' + guardianError.message +
          '. Do not register the child again; correct the guardian link.')
        await loadWorkspace()
        return
      }

      if (patientForm.doctor_id) {
        const { error: assignmentError } = await supabase
          .from('doctor_assignments')
          .insert({
            doctor_id: patientForm.doctor_id,
            child_id: child.id,
            assigned_by: session.user.id,
            status: 'active'
          })

        if (assignmentError) {
          setMessage('Patient and guardian registered. Doctor assignment failed: ' +
            assignmentError.message + '. Patient ID: ' + child.patient_code)
          await loadWorkspace()
          return
        }
      }

      await audit('patient_registered', 'children', child.id, {
        patient_code: child.patient_code,
        guardian_id: patientForm.guardian_id,
        doctor_id: patientForm.doctor_id || null
      })

      setPatientForm({
        display_name: '',
        date_of_birth: '',
        sex: '',
        notes: '',
        guardian_id: '',
        doctor_id: ''
      })
      setMessage('Patient registered successfully. Patient ID: ' + child.patient_code)
      await loadWorkspace()
    } catch (error) {
      setMessage('Patient registration failed: ' + error.message)
    } finally {
      setBusy(false)
    }
  }

  async function signOut() {
    await supabase.auth.signOut()
    localStorage.removeItem('neurobloom-portal')
    setPortalMode('parent')
    setProfile(null)
    setSession(null)
  }

  async function audit(action, resourceType, resourceId, metadata = {}) {
    const { error } = await supabase.from('audit_logs').insert({
      actor_id: session.user.id,
      action,
      resource_type: resourceType,
      resource_id: resourceId || null,
      metadata
    })
    if (error) console.warn('Audit event could not be written:', error.message)
  }

  async function submitAssessment(event) {
    event.preventDefault()
    setBusy(true)
    setMessage('')

    try {
      const payload = {
        ...clinicalForm,
        child_id: clinicalForm.child_id,
        doctor_id: session.user.id,
        care_plan_id: clinicalForm.care_plan_id || null,
        status: 'draft',
      }

      const { data, error } = await supabase
        .from('clinical_assessments')
        .insert(payload)
        .select()
        .single()

      if (error) throw error

      await audit('clinical_assessment_created', 'clinical_assessments', data.id)
      setMessage('Assessment saved as a draft. Review and sign it after completing your clinical review.')
      setClinicalForm({
        child_id: '',
        presenting_history: '',
        developmental_history: '',
        examination_notes: '',
        clinical_findings: '',
        clinician_assessment: '',
        differential_considerations: '',
        limitations: '',
        follow_up_plan: ''
      })
      await loadWorkspace()
    } catch (error) {
      setMessage(error.message || 'Unable to save clinical assessment.')
    } finally {
      setBusy(false)
    }
  }

  async function submitCarePlan(event) {
    event.preventDefault()
    setBusy(true)

    const { data, error } = await supabase
      .from('care_plans')
      .insert({
        ...planForm,
        doctor_id: session.user.id,
        status: 'draft'
      })
      .select()
      .single()

    if (error) setMessage(error.message)
    else {
      await audit('care_plan_created', 'care_plans', data.id)
      setMessage('Care plan saved as a draft.')
      setPlanForm(emptyForm)
      await loadWorkspace()
    }
    setBusy(false)
  }

  async function submitPrescription(event) {
    event.preventDefault()
    setBusy(true)

    if (
      prescriptionForm.prescription_type === 'medication' &&
      (!prescriptionForm.medication_name || !prescriptionForm.dosage ||
       !prescriptionForm.route || !prescriptionForm.frequency ||
       !prescriptionForm.duration)
    ) {
      setMessage('Complete all medication fields before saving a medication prescription.')
      setBusy(false)
      return
    }

    const { data, error } = await supabase
      .from('prescriptions')
      .insert({
        ...prescriptionForm,
        child_id: prescriptionForm.child_id,
        care_plan_id: prescriptionForm.care_plan_id || null,
        doctor_id: session.user.id,
        status: 'draft'
      })
      .select()
      .single()

    if (error) setMessage(error.message)
    else {
      await audit('prescription_draft_created', 'prescriptions', data.id)
      setMessage('Prescription draft saved. The clinician must review and issue it.')
      setPrescriptionForm({
        child_id: '',
        care_plan_id: '',
        prescription_type: 'activity',
        title: '',
        instructions: '',
        medication_name: '',
        dosage: '',
        route: '',
        frequency: '',
        duration: ''
      })
      await loadWorkspace()
    }
    setBusy(false)
  }

  async function submitAssignment(event) {
    event.preventDefault()

    const gameIds = Array.isArray(assignmentForm.game_ids)
      ? [...new Set(assignmentForm.game_ids.filter(Boolean))]
      : (assignmentForm.game_id ? [assignmentForm.game_id] : [])

    if (!assignmentForm.child_id || gameIds.length === 0) {
      setMessage('Select a patient and at least one activity.')
      return
    }

    setBusy(true)
    setMessage('')

    try {
      const payload = gameIds.map(gameId => ({
        child_id: assignmentForm.child_id,
        game_id: gameId,
        care_plan_id: assignmentForm.care_plan_id || null,
        instructions: assignmentForm.instructions,
        difficulty: assignmentForm.difficulty,
        sessions_per_week: Number(assignmentForm.sessions_per_week),
        session_limit_minutes: Number(assignmentForm.session_limit_minutes),
        start_date: assignmentForm.start_date || null,
        end_date: assignmentForm.end_date || null,
        doctor_id: session.user.id,
        status: 'active'
      }))

      const { data, error } = await supabase
        .from('game_assignments')
        .insert(payload)
        .select()

      if (error) throw error

      for (const row of (data || [])) {
        await audit('game_assignment_created', 'game_assignments', row.id, {
          child_id: row.child_id,
          game_id: row.game_id
        })
      }

      setMessage(`${data?.length || gameIds.length} activities assigned successfully.`)
      setAssignmentForm({
        child_id: assignmentForm.child_id,
        game_id: '',
        game_ids: [],
        care_plan_id: '',
        instructions: '',
        difficulty: 'beginner',
        sessions_per_week: 3,
        session_limit_minutes: 15,
        start_date: '',
        end_date: ''
      })
      setSelectedGame('')
      await loadWorkspace()
    } catch (error) {
      setMessage('Activity assignment failed: ' + (error.message || 'Database error'))
    } finally {
      setBusy(false)
    }
  }

  async function submitAppointment(event) {
    event.preventDefault()
    setBusy(true)

    const { data, error } = await supabase
      .from('appointments')
      .insert({
        ...appointmentForm,
        doctor_id: isDoctor ? session.user.id : null,
        created_by: session.user.id,
        status: 'requested'
      })
      .select()
      .single()

    if (error) setMessage(error.message)
    else {
      await audit('appointment_requested', 'appointments', data.id)
      setMessage('Appointment request saved.')
      await loadWorkspace()
    }
    setBusy(false)
  }

  async function submitComplaint(event) {
    event.preventDefault()

    if (!complaintForm.child_id || !complaintForm.subject.trim() || !complaintForm.complaint.trim()) {
      setMessage('Select a child and complete the subject and message.')
      return
    }

    setBusy(true)

    const { data, error } = await supabase
      .from('parent_complaints')
      .insert({
        ...complaintForm,
        subject: complaintForm.subject.trim(),
        complaint: complaintForm.complaint.trim(),
        submitted_by: session.user.id,
        status: 'submitted'
      })
      .select()
      .single()

    if (error) {
      setMessage('Complaint could not be submitted: ' + error.message)
    } else {
      await audit('parent_complaint_submitted', 'parent_complaints', data.id)
      setComplaintForm({ child_id: '', subject: '', complaint: '', onset_date: '', urgency: 'routine' })
      setMessage('Your message has been submitted to the care team.')
      await loadWorkspace()
    }

    setBusy(false)
  }

  async function linkChildAccount(userId, childId) {
    if (!isAdmin || !userId || !childId) return

    const childUser = users.find(u => u.id === userId)

    if (!childUser || childUser.role !== 'child' || childUser.account_status !== 'active') {
      setMessage('Only an existing active Child account can be linked.')
      return
    }

    const alreadyLinked = childAccounts.some(
      link => link.user_id === userId || link.child_id === childId
    )

    if (alreadyLinked) {
      setMessage('This account or patient is already linked. Each child login and patient record can have only one link.')
      return
    }

    const confirmed = window.confirm('Link this active Child login to the selected patient record?')
    if (!confirmed) return

    setBusy(true)

    const { data, error } = await supabase
      .from('child_accounts')
      .insert({
        user_id: userId,
        child_id: childId,
        linked_by: session.user.id
      })
      .select()
      .single()

    if (error) {
      setMessage('Child account link failed: ' + error.message)
    } else {
      await audit('child_account_linked', 'child_accounts', data.user_id, { child_id: childId })
      setMessage('Child login linked successfully.')
      setChildLinkSelections(prev => ({ ...prev, [userId]: '' }))
      await loadWorkspace()
    }

    setBusy(false)
  }

  async function submitReferral(event) {
    event.preventDefault()
    setBusy(true)

    const { data, error } = await supabase
      .from('referrals')
      .insert({
        ...referralForm,
        doctor_id: session.user.id,
        status: 'issued'
      })
      .select()
      .single()

    if (error) setMessage(error.message)
    else {
      await audit('referral_created', 'referrals', data.id)
      setMessage('Referral recorded.')
      await loadWorkspace()
    }
    setBusy(false)
  }

  async function reviewDoctor(id, status) {
    if (!['verified', 'rejected'].includes(status)) {
      setMessage('Invalid verification decision.')
      return
    }

    const notes = window.prompt(
      `Enter the reason or review notes for ${status}:`
    )

    if (notes === null) return

    setBusy(true)
    setMessage('')

    try {
      // Find the doctor associated with this verification application.
      const { data: verification, error: lookupError } = await supabase
        .from('doctor_verifications')
        .select('id, doctor_id, verification_status')
        .eq('id', id)
        .single()

      if (lookupError) throw lookupError

      // Record the administrator's verification decision.
      const { error: verificationError } = await supabase
        .from('doctor_verifications')
        .update({
          verification_status: status,
          verified_by: session.user.id,
          verification_notes: notes,
          verified_at: new Date().toISOString()
        })
        .eq('id', id)

      if (verificationError) throw verificationError

      // Grant Doctor workspace access only after successful verification.
      if (status === 'verified') {
        const { error: profileError } = await supabase
          .from('profiles')
          .update({
            role: 'doctor',
            account_status: 'active'
          })
          .eq('id', verification.doctor_id)

        if (profileError) {
          setMessage(
            'Verification was recorded, but Doctor access could not be activated: ' +
            profileError.message
          )
          await loadWorkspace()
          return
        }
      }

      await audit(
        'doctor_verification_' + status,
        'doctor_verifications',
        id,
        { doctor_id: verification.doctor_id, notes }
      )

      setMessage(
        status === 'verified'
          ? 'Doctor verified. Doctor workspace access has been activated.'
          : 'Doctor verification rejected.'
      )

      await loadWorkspace()
    } catch (error) {
      setMessage(error.message || 'Unable to process doctor verification.')
    } finally {
      setBusy(false)
    }
  }

  async function updateUser(id, field, value) {
    if (id === session.user.id && field === 'role') {
      setMessage('You cannot change your own administrator role here.')
      return
    }
    const confirmed = window.confirm(`Change this account's ${field} to ${value}?`)
    if (!confirmed) return
    setBusy(true)

    const { error } = await supabase
      .from('profiles')
      .update({ [field]: value })
      .eq('id', id)

    if (error) setMessage(error.message)
    else {
      await audit('profile_' + field + '_updated', 'profiles', id, { value })
      setMessage('Account updated.')
      await loadWorkspace()
    }
    setBusy(false)
  }

  async function publishGame(id, current) {
    const { error } = await supabase
      .from('game_catalog')
      .update({ is_published: !current })
      .eq('id', id)

    if (error) setMessage(error.message)
    else {
      await audit('game_publication_changed', 'game_catalog', id, { published: !current })
      await loadWorkspace()
    }
  }

  const filteredPatients = useMemo(() => {
    const q = search.toLowerCase().trim()
    if (!q) return patients
    return patients.filter(p =>
      `${p.display_name} ${p.patient_code}`.toLowerCase().includes(q)
    )
  }, [patients, search])

  const selectedChild = patients.find(p => p.id === selectedPatient)

  if (!supabase) {
    return (
      <div className="setup-screen">
        <div className="setup-card">
          <HeartPulse size={42} />
          <h1>NeuroBloom setup required</h1>
          <p>Vite cannot find your Supabase URL or publishable key.</p>
          <p>Start the frontend using the PowerShell environment commands provided with this code.</p>
        </div>
      </div>
    )
  }

  if (loading) return <div className="loading-screen"><Activity className="spin" /> Loading NeuroBloom ... </div>

  if (!session) {
    return (
      <main className="auth-screen">
        <section className="auth-brand">
          <div className="brand-mark"><HeartPulse size={30} /></div>
          <div className="eyebrow">CLINICAL CARE PLATFORM</div>
          <h1>NeuroBloom</h1>
          <p>Connected care. Thoughtful progress. Clinician-led decisions.</p>
          <div className="auth-note">
            <ShieldCheck size={18} />
            Secure access for authorized NeuroBloom users
          </div>
        </section>
        <form className="auth-card" onSubmit={authMode === 'login' ? signIn : signUp}>
          <div className="eyebrow">WELCOME</div>
          <h2>{authMode === 'login' ? 'Sign in to your workspace' : 'Create an account'}</h2>
          <label>
            {authMode === 'login' ? 'Sign in as' : 'Register as'}
            <select value={authRole} onChange={e => setAuthRole(e.target.value)}>
              <option value="parent">Parent</option>
              {authMode === 'login' && <option value="child">Child</option>}
              <option value="doctor">Doctor</option>
              {authMode === 'login' && <option value="administrator">Administrator</option>}
            </select>
          </label>
          {authMode === 'signup' && (
            <label>Full name<input value={fullName} onChange={e => setFullName(e.target.value)} required /></label>
          )}
          <label>Email address<input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></label>
          <label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} minLength={8} required /></label>
          {authError && <div className="notice">{authError}</div>}
          <button className="primary full" disabled={busy}>
            {busy ? 'Please wait ... ' : authMode === 'login' ? 'Sign in' : 'Register'}
          </button>
          <button type="button" className="text-button" onClick={() => { setAuthMode(authMode === 'login' ? 'signup' : 'login'); setAuthError('') }}>
            {authMode === 'login' ? 'Create an account' : 'Back to sign in'}
          </button>
          <p className="fine-print">
            Parent: direct registration. Doctor: professional credential verification required.
            Child: account setup must be completed by a parent or guardian.
            Administrator: access is granted only by an authorized administrator.
            Choosing a role never grants permissions by itself.
          </p>
        </form>
      </main>
    )
  }

  if (!profile) {
    return <div className="loading-screen"><ShieldCheck /> Checking account permissions ...  {authError}</div>
  }

  if (!isActive) {
    return (
      <div className="pending-screen">
        <ShieldCheck size={42} />
        <h1>Account access is restricted</h1>
        <p>Your account status is <strong>{profile.account_status}</strong>.</p>
        <p>Contact the NeuroBloom platform administrator. Do not create another account to bypass verification.</p>
        <button className="secondary" onClick={signOut}>Sign out</button>
      </div>
    )
  }

  if (profile.role === 'doctor' && !isDoctor) {
    return (
      <main className="auth-screen">
        <section className="auth-brand">
          <div className="brand-mark"><HeartPulse size={30} /></div>
          <div className="eyebrow">NEUROBLOOM ACCOUNT</div>
          <h1>Welcome, {profile.full_name || 'User'}</h1>
          <p>Your current account role is {profile.role}. Clinical access is granted only after professional verification.</p>
          <div className="auth-note">
            <ShieldCheck size={18} />
            Account status: {profile.account_status}
          </div>
          <button className="secondary" onClick={signOut}>Sign out</button>
        </section>

        <section className="auth-card">
          <div className="eyebrow">PROFESSIONAL ONBOARDING</div>
          <h2>Doctor verification application</h2>
          <p className="muted">
            Submit your professional details. Your account will not receive Doctor workspace permissions until an administrator verifies your credentials.
          </p>

          <form onSubmit={submitDoctorApplication}>
            <label>Legal name
              <input required value={doctorApplication.legal_name}
                onChange={e => setDoctorApplication({ ...doctorApplication, legal_name: e.target.value })} />
            </label>
            <label>Medical qualification
              <input required placeholder="e.g. MBBS, MD, PhD"
                value={doctorApplication.qualification}
                onChange={e => setDoctorApplication({ ...doctorApplication, qualification: e.target.value })} />
            </label>
            <label>Professional registration number
              <input required value={doctorApplication.registration_number}
                onChange={e => setDoctorApplication({ ...doctorApplication, registration_number: e.target.value })} />
            </label>
            <label>Medical council / licensing authority
              <input required placeholder="e.g. State Medical Council"
                value={doctorApplication.medical_council}
                onChange={e => setDoctorApplication({ ...doctorApplication, medical_council: e.target.value })} />
            </label>
            <label>Jurisdiction
              <select value={doctorApplication.jurisdiction}
                onChange={e => setDoctorApplication({ ...doctorApplication, jurisdiction: e.target.value })}>
                <option value="India">India</option>
                <option value="USA">United States</option>
                <option value="Other">Other</option>
              </select>
            </label>

            {authError && <div className="notice">{authError}</div>}

            <button className="primary full" disabled={busy}>
              {busy ? 'Submitting ... ' : 'Submit Doctor verification'}
            </button>
          </form>

          <div className="notice warning">
            Do not submit false or unverified credentials. Submission does not authorize clinical practice or grant patient access.
          </div>
        </section>
      </main>
    )
  }

  const currentNavigation = isAdmin
    ? [{ id: 'overview', label: 'Overview', icon: Activity }, ...adminNavigation]
    : isChild ? childNavigation : isParent ? parentNavigation : navigation

  const count = value => Number(value || 0)

  return (
    <div className={`app-shell ${isChild ? 'child-app-shell' : ''}`}>
      <aside className={`sidebar ${isChild ? 'child-sidebar' : ''} ${mobileMenu ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-mark small">{isChild ? <Gamepad2 size={22} /> : <HeartPulse size={22} />}</div>
          <div><strong>NeuroBloom</strong><span>{isChild ? 'Your activity world' : 'Clinical workspace'}</span></div>
          <button className="mobile-close" onClick={() => setMobileMenu(false)}><X /></button>
        </div>

        <div className="workspace-label">{isChild ? 'PLAY WORLD' : isAdmin ? 'ADMINISTRATION' : 'CLINICAL WORKSPACE'}</div>
        <nav>
          {currentNavigation.map(item => {
            const Icon = item.icon
            return (
              <button key={item.id} className={`nav-item ${page === item.id ? 'active' : ''}`} onClick={() => { setPage(item.id); setMobileMenu(false) }}>
                <Icon size={18} /><span>{item.label}</span><ChevronRight size={14} />
              </button>
            )
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="secure-indicator"><ShieldCheck size={16} /> Role-based access enabled</div>
          <div className="profile-mini">
            <div className="avatar">{(profile.full_name || 'U').slice(0, 1).toUpperCase()}</div>
            <div className="profile-text"><strong>{profile.full_name || 'NeuroBloom user'}</strong><span>{profile.role}</span></div>
            <button title="Sign out" onClick={signOut}><LogOut size={17} /></button>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobileMenu(true)}><Menu /></button>
          <div><span className="eyebrow">NEUROBLOOM / {isAdmin ? 'ADMIN' : isChild ? 'CHILD' : isParent ? 'PARENT' : 'DOCTOR'}</span><h1>{currentNavigation.find(n => n.id === page)?.label || 'Workspace'}</h1></div>
          <div className="top-actions">
            {profile.role === 'parent' && (
              <button
                type="button"
                className="small-button"
                onClick={() => {
                  const nextMode = isChild ? 'parent' : 'child'
                  setPortalMode(nextMode)
                  localStorage.setItem('neurobloom-portal', nextMode)
                  setPage(nextMode === 'child' ? 'games' : 'overview')
                  setMessage('Switched to the ' + (nextMode === 'child' ? 'Child' : 'Parent') + ' Portal. Your login is unchanged.')
                }}
              >
                {isChild ? 'Switch to Parent Portal' : 'Switch to Child Portal'}
              </button>
            )}
            <span className="role-pill"><ShieldCheck size={14} /> {isAdmin ? 'Administrator' : isChild ? 'Child portal' : isParent ? 'Parent portal' : 'Doctor'}</span>
            <button className="icon-button" onClick={loadWorkspace} title="Refresh"><RefreshCw size={18} /></button>
          </div>
        </header>

        {message && <div className="global-message"><AlertTriangle size={17} /> <span>{message}</span><button onClick={() => setMessage('')}><X size={16} /></button></div>}

        {(page === 'patients' || page === 'games' ||
          page === 'contact-care' || page === 'family-workflow') &&
          (isParent || isChild) && (
            <PortalWorkflows
              client={supabase}
              session={session}
              profile={profile}
              mode={isChild ? 'child' : 'parent'}
              view={page}
            />
        )}
        {page === 'doctor-inbox' && isDoctor && <PortalWorkflows client={supabase} session={session} profile={profile} mode="doctor" />}
        {page === 'analytics' && (isDoctor || isParent) && <AnalyticsDashboard client={supabase} patients={patients} assignments={assignments} role={isDoctor ? 'doctor' : 'parent'} />}
        {page === 'overview' && !isParent && !isChild && (
          <section className="page-content">
            <div className="welcome-row">
              <div><div className="eyebrow">YOUR WORKSPACE</div><h2>Welcome, {profile.full_name || 'Doctor'}</h2><p>{isAdmin ? 'Monitor platform operations and account governance.' : 'Review assigned patients and coordinate clinician-led care.'}</p></div>
              <span className="status-chip"><span className="status-dot" /> Secure session</span>
            </div>

            <div className="stats-grid">
              {(isAdmin ? [
                ['Registered accounts', users.length, Users],
                ['Doctor verifications', doctorVerifications.length, ShieldCheck],
                ['Published games', games.length, Gamepad2],
                ['Audit events loaded', auditLogs.length, Shield]
              ] : [
                ['Assigned patients', patients.length, Users],
                ['Published games', games.length, Gamepad2],
                ['Active assignments', assignments.filter(a => a.status === 'active').length, ClipboardList],
                ['Pending complaints', complaints.filter(c => c.status === 'submitted' || c.status === 'under_review').length, FileText]
              ]).map(([label, value, Icon]) => (
                <div className="stat-card" key={label}><div className="stat-icon"><Icon size={20} /></div><span>{label}</span><strong>{count(value)}</strong></div>
              ))}
            </div>

            <div className="content-grid">
              <section className="panel">
                <div className="panel-heading"><div><h3>{isAdmin ? 'Platform governance' : 'Clinical activity'}</h3><p>Current workspace information</p></div><Activity size={20} /></div>
                {isAdmin ? (
                  <div className="quick-list">
                    <div><ShieldCheck /><span>Doctor credential reviews</span><strong>{doctorVerifications.filter(d => d.verification_status === 'pending').length} pending</strong></div>
                    <div><Users /><span>Accounts requiring attention</span><strong>{users.filter(u => u.account_status !== 'active').length}</strong></div>
                    <div><Shield /><span>Recent audit events</span><strong>{auditLogs.length}</strong></div>
                  </div>
                ) : (
                  <div className="quick-list">
                    <div><FileText /><span>Parent complaints</span><strong>{complaints.length}</strong></div>
                    <div><ClipboardCheck /><span>Clinical assessments</span><strong>{assessments.length}</strong></div>
                    <div><CalendarDays /><span>Appointments</span><strong>{appointments.length}</strong></div>
                    <div><ChartNoAxesCombined /><span>Progress reports</span><strong>{reports.length}</strong></div>
                  </div>
                )}
              </section>
              <section className="panel">
                <div className="panel-heading"><div><h3>Clinical governance</h3><p>Important operating principles</p></div><ShieldCheck size={20} /></div>
                <ul className="governance-list">
                  <li>Clinical decisions remain with the responsible practitioner.</li>
                  <li>Developmental milestones are monitoring aids, not diagnostic tests.</li>
                  <li>Game scores are descriptive activity observations, not diagnoses or IQ scores.</li>
                  <li>Review consent, identity and assignment before accessing a child's record.</li>
                  <li>Document the reasoning behind clinical decisions and amendments.</li>
                </ul>
              </section>
            </div>
          </section>
        )}

        {page === 'patients' && isParent && false && (
          <section className="page-content">
            <div className="section-toolbar">
              <div><h2>My children</h2><p>Children linked to your parent or guardian account.</p></div>
            </div>
            <div className="panel table-panel">
              <table><thead><tr><th>Child</th><th>Patient ID</th><th>Date of birth</th><th>Registered</th></tr></thead>
                <tbody>
                  {patients.map(p => <tr key={p.id}>
                    <td><strong>{p.display_name}</strong></td>
                    <td><code>{p.patient_code}</code></td>
                    <td>{p.date_of_birth || 'Not provided'}</td>
                    <td>{p.created_at ? new Date(p.created_at).toLocaleDateString() : '?'}</td>
                  </tr>)}
                  {!patients.length && <tr><td colSpan="4" className="empty-cell">No children are linked to your account yet. Contact the NeuroBloom administrator.</td></tr>}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {page === 'patients' && isDoctor && (
          <section className="page-content">
            <div className="section-toolbar"><div><h2>Assigned patients</h2><p>Patients accessible through your verified doctor assignment.</p></div><div className="search-box"><Search size={17} /><input placeholder="Search name or patient ID" value={search} onChange={e => setSearch(e.target.value)} /></div></div>
            <div className="panel table-panel"><table><thead><tr><th>Patient</th><th>Patient ID</th><th>Date of birth</th><th>Registered</th><th></th></tr></thead><tbody>
              {filteredPatients.map(p => <tr key={p.id}><td><strong>{p.display_name}</strong></td><td><code>{p.patient_code}</code></td><td>{p.date_of_birth || 'Not provided'}</td><td>{new Date(p.created_at).toLocaleDateString()}</td><td><button className="small-button" onClick={() => { setSelectedPatient(p.id); setPage('assessments') }}>Review <ChevronRight size={14} /></button></td></tr>)}
              {!filteredPatients.length && <tr><td colSpan="5" className="empty-cell">No accessible patients found. Patient access is managed through verified doctor assignments.</td></tr>}
            </tbody></table></div>
          </section>
        )}

        {page === 'complaints' && isDoctor && (
          <section className="page-content">
            <div className="section-toolbar">
              <div>
                <h2>Parent complaint inbox</h2>
                <p>Review parent concerns and claim available cases.</p>
              </div>
              <button className="secondary" onClick={loadWorkspace} disabled={busy}>
                <RefreshCw size={15} /> Refresh inbox
              </button>
            </div>

            <div className="panel table-panel">
              {!complaints.length ? (
                <div className="empty-cell">No complaints are currently available to your account.</div>
              ) : (
                <table>
                  <thead>
                    <tr>
                      <th>Complaint</th>
                      <th>Patient</th>
                      <th>Urgency</th>
                      <th>Submitted</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {complaints.map(c => {
                      const available =
                        !c.assigned_doctor_id &&
                        ['submitted', 'available'].includes(c.status)
                      const patient = patients.find(p => p.id === c.child_id)

                      return (
                        <tr key={c.id}>
                          <td>
                            <strong>{c.subject || 'Parent concern'}</strong>
                            <div className="muted">{c.complaint || 'No description provided.'}</div>
                          </td>
                          <td>
                            {patient
                              ? <><strong>{patient.display_name}</strong><div><code>{patient.patient_code}</code></div></>
                              : <code>Awaiting assignment</code>}
                          </td>
                          <td>{c.urgency || 'Not specified'}</td>
                          <td>{c.created_at ? new Date(c.created_at).toLocaleDateString() : '?'}</td>
                          <td>{String(c.status || '').replaceAll('_', ' ')}</td>
                          <td>
                            {available ? (
                              <button
                                className="small-button"
                                disabled={busy}
                                onClick={() => claimComplaint(c.id)}
                              >
                                {busy ? 'Claiming...' : 'Claim complaint'}
                              </button>
                            ) : c.assigned_doctor_id === session?.user?.id ? (
                              <span className="status-chip">Assigned to you</span>
                            ) : (
                              <span className="muted">Not available</span>
                            )}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              )}
            </div>
          </section>
        )}

        {page === 'assessments' && isDoctor && (
          <section className="page-content">
            <div className="section-toolbar"><div><h2>Clinical assessment</h2><p>Document clinician observations and assessment. Saving creates a draft.</p></div></div>
            <form className="panel form-panel" onSubmit={submitAssessment}>
              <label>Patient<select required value={clinicalForm.child_id} onChange={e => setClinicalForm({ ...clinicalForm, child_id: e.target.value })}><option value="">Select assigned patient</option>{patients.map(p => <option key={p.id} value={p.id}>{p.display_name}  -  {p.patient_code}</option>)}</select></label>
              <label>Presenting history<textarea value={clinicalForm.presenting_history} onChange={e => setClinicalForm({ ...clinicalForm, presenting_history: e.target.value })} /></label>
              <label>Developmental history<textarea value={clinicalForm.developmental_history} onChange={e => setClinicalForm({ ...clinicalForm, developmental_history: e.target.value })} /></label>
              <label>Examination notes<textarea value={clinicalForm.examination_notes} onChange={e => setClinicalForm({ ...clinicalForm, examination_notes: e.target.value })} /></label>
              <label>Clinical findings<textarea value={clinicalForm.clinical_findings} onChange={e => setClinicalForm({ ...clinicalForm, clinical_findings: e.target.value })} /></label>
              <label>Clinician assessment <textarea required value={clinicalForm.clinician_assessment} onChange={e => setClinicalForm({ ...clinicalForm, clinician_assessment: e.target.value })} /></label>
              <label>Differential considerations<textarea value={clinicalForm.differential_considerations} onChange={e => setClinicalForm({ ...clinicalForm, differential_considerations: e.target.value })} /></label>
              <label>Limitations and uncertainty<textarea value={clinicalForm.limitations} onChange={e => setClinicalForm({ ...clinicalForm, limitations: e.target.value })} /></label>
              <label>Follow-up plan<textarea value={clinicalForm.follow_up_plan} onChange={e => setClinicalForm({ ...clinicalForm, follow_up_plan: e.target.value })} /></label>
              <button className="primary" disabled={busy}><Save size={16} /> Save assessment draft</button>
            </form>
            <RecordList title="Previous assessments" rows={assessments} patients={patients} />
          </section>
        )}

        {page === 'careplans' && isDoctor && (
          <section className="page-content">
            <div className="section-toolbar"><div><h2>Care plans</h2><p>Create a clinician-authored care plan for an assigned patient.</p></div></div>
            <form className="panel form-panel" onSubmit={submitCarePlan}>
              <label>Patient<select required value={planForm.child_id} onChange={e => setPlanForm({ ...planForm, child_id: e.target.value })}><option value="">Select patient</option>{patients.map(p => <option key={p.id} value={p.id}>{p.display_name}  -  {p.patient_code}</option>)}</select></label>
              <label>Plan title<input required value={planForm.title} onChange={e => setPlanForm({ ...planForm, title: e.target.value })} /></label>
              <label>Clinical instructions and goals<textarea required value={planForm.instructions} onChange={e => setPlanForm({ ...planForm, instructions: e.target.value })} /></label>
              <div className="form-row"><label>Start date<input type="date" value={planForm.start_date} onChange={e => setPlanForm({ ...planForm, start_date: e.target.value })} /></label><label>Review date<input type="date" value={planForm.review_date} onChange={e => setPlanForm({ ...planForm, review_date: e.target.value })} /></label></div>
              <button className="primary" disabled={busy}><Save size={16} /> Save care plan draft</button>
            </form>
            <RecordList title="Care plans" rows={carePlans} patients={patients} />
          </section>
        )}

        {page === 'prescriptions' && isDoctor && (
          <section className="page-content">
            <div className="notice warning"><AlertTriangle size={18} /> Medication information must be entered and verified by the treating clinician. NeuroBloom does not recommend drugs or calculate doses.</div>
            <form className="panel form-panel" onSubmit={submitPrescription}>
              <h3>Prescription authoring</h3>
              <label>Patient<select required value={prescriptionForm.child_id} onChange={e => setPrescriptionForm({ ...prescriptionForm, child_id: e.target.value })}><option value="">Select patient</option>{patients.map(p => <option key={p.id} value={p.id}>{p.display_name}  -  {p.patient_code}</option>)}</select></label>
              <label>Prescription type<select value={prescriptionForm.prescription_type} onChange={e => setPrescriptionForm({ ...prescriptionForm, prescription_type: e.target.value })}><option value="activity">Activity</option><option value="therapy">Therapy</option><option value="medication">Medication</option><option value="other">Other</option></select></label>
              <label>Title<input required value={prescriptionForm.title} onChange={e => setPrescriptionForm({ ...prescriptionForm, title: e.target.value })} /></label>
              {prescriptionForm.prescription_type === 'medication' && <>
                <label>Medication name<input required value={prescriptionForm.medication_name} onChange={e => setPrescriptionForm({ ...prescriptionForm, medication_name: e.target.value })} /></label>
                <div className="form-row"><label>Dose / dosage<input required value={prescriptionForm.dosage} onChange={e => setPrescriptionForm({ ...prescriptionForm, dosage: e.target.value })} /></label><label>Route<input required value={prescriptionForm.route} onChange={e => setPrescriptionForm({ ...prescriptionForm, route: e.target.value })} /></label></div>
                <div className="form-row"><label>Frequency<input required value={prescriptionForm.frequency} onChange={e => setPrescriptionForm({ ...prescriptionForm, frequency: e.target.value })} /></label><label>Duration<input required value={prescriptionForm.duration} onChange={e => setPrescriptionForm({ ...prescriptionForm, duration: e.target.value })} /></label></div>
              </>}
              <label>Instructions<textarea required value={prescriptionForm.instructions} onChange={e => setPrescriptionForm({ ...prescriptionForm, instructions: e.target.value })} /></label>
              <button className="primary" disabled={busy}><Save size={16} /> Save prescription draft</button>
            </form>
            <RecordList title="Prescription records" rows={prescriptions} patients={patients} />
          </section>
        )}

        {page === 'games' && !isParent && !isChild && (
          <section className="page-content">
            <div className="section-toolbar"><div><h2>Published game catalogue</h2><p>Starter educational cognitive activities. Not validated treatments or diagnostic instruments.</p></div><span className="status-chip">{games.length} published</span></div>
            <div className="game-grid">{games.map(g => <article className="game-card" key={g.id}><div className="game-category">{g.skill_category}</div><h3>{g.name}</h3><p>{g.description}</p><div className="game-meta">{g.age_min_months ?? ' - '} - {g.age_max_months ?? ' - '} months</div><details><summary>Instructions and safety</summary><p>{g.instructions}</p><p>{g.safety_notes || "Use adult supervision and adapt to the child's needs."}</p><p>Reference: {g.evidence_reference || 'Starter educational activity; no clinical validation claim.'}</p></details>{isDoctor && <button className="small-button" onClick={() => { setSelectedGame(g.id); setAssignmentForm({ ...assignmentForm, game_id: '', game_ids: [g.id] }); setPage('assignments') }}>Assign game <ChevronRight size={14} /></button>}{isAdmin && <button className="small-button" onClick={() => publishGame(g.id, g.is_published)}>{g.is_published ? 'Unpublish' : 'Publish'}</button>}</article>)}</div>
          </section>
        )}

        {page === 'assignments' && isDoctor && (
          <section className="page-content">
            <div className="section-toolbar"><div><h2>Prescribe game activities</h2><p>Assign an activity to a patient under your verified care.</p></div></div>
            <form className="panel form-panel" onSubmit={submitAssignment}>
              <label>Patient<select required value={assignmentForm.child_id} onChange={e => setAssignmentForm({ ...assignmentForm, child_id: e.target.value })}><option value="">Select patient</option>{patients.map(p => <option key={p.id} value={p.id}>{p.display_name}  -  {p.patient_code}</option>)}</select></label>
              <label>Published game<select required value={assignmentForm.game_id} onChange={e => setAssignmentForm({ ...assignmentForm, game_id: e.target.value })}><option value="">Select activity</option>{games.map(g => <option key={g.id} value={g.id}>{g.game_code}  -  {g.name} ({g.skill_category})</option>)}</select></label>
              <label>Care plan (optional)<select value={assignmentForm.care_plan_id} onChange={e => setAssignmentForm({ ...assignmentForm, care_plan_id: e.target.value })}><option value="">No linked care plan</option>{carePlans.filter(p => p.child_id === assignmentForm.child_id).map(p => <option key={p.id} value={p.id}>{p.title}</option>)}</select></label>
              <div className="form-row"><label>Difficulty<select value={assignmentForm.difficulty} onChange={e => setAssignmentForm({ ...assignmentForm, difficulty: e.target.value })}><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></select></label><label>Sessions per week<input type="number" min="1" max="14" value={assignmentForm.sessions_per_week} onChange={e => setAssignmentForm({ ...assignmentForm, sessions_per_week: e.target.value })} /></label><label>Session limit (minutes)<input type="number" min="1" max="60" value={assignmentForm.session_limit_minutes} onChange={e => setAssignmentForm({ ...assignmentForm, session_limit_minutes: e.target.value })} /></label></div>
              <div className="form-row"><label>Start date<input type="date" value={assignmentForm.start_date} onChange={e => setAssignmentForm({ ...assignmentForm, start_date: e.target.value })} /></label><label>End date<input type="date" value={assignmentForm.end_date} onChange={e => setAssignmentForm({ ...assignmentForm, end_date: e.target.value })} /></label></div>
              <label>Doctor's instructions<textarea value={assignmentForm.instructions} onChange={e => setAssignmentForm({ ...assignmentForm, instructions: e.target.value })} /></label>
              <button className="primary" disabled={busy}><Gamepad2 size={17} /> Assign activity</button>
            </form>
            <RecordList title="Existing game assignments" rows={assignments} patients={patients} />
          </section>
        )}

        {page === 'appointments' && isDoctor && (
          <section className="page-content">
            <form className="panel form-panel" onSubmit={submitAppointment}>
              <h3>Appointment request</h3>
              <label>Patient<select required value={appointmentForm.child_id} onChange={e => setAppointmentForm({ ...appointmentForm, child_id: e.target.value })}><option value="">Select patient</option>{patients.map(p => <option key={p.id} value={p.id}>{p.display_name}</option>)}</select></label>
              <label>Scheduled date and time<input type="datetime-local" required value={appointmentForm.scheduled_at} onChange={e => setAppointmentForm({ ...appointmentForm, scheduled_at: e.target.value })} /></label>
              <div className="form-row"><label>Appointment type<select value={appointmentForm.appointment_type} onChange={e => setAppointmentForm({ ...appointmentForm, appointment_type: e.target.value })}><option value="follow_up">Follow-up</option><option value="initial">Initial</option><option value="review">Review</option></select></label><label>Priority<select value={appointmentForm.priority} onChange={e => setAppointmentForm({ ...appointmentForm, priority: e.target.value })}><option value="routine">Routine</option><option value="prompt">Prompt</option><option value="urgent">Urgent</option></select></label></div>
              <label>Notes<textarea value={appointmentForm.notes} onChange={e => setAppointmentForm({ ...appointmentForm, notes: e.target.value })} /></label>
              <button className="primary">Save appointment request</button>
            </form>
            <RecordList title="Appointments" rows={appointments} patients={patients} />
          </section>
        )}

        {page === 'referrals' && isDoctor && (
          <section className="page-content">
            <form className="panel form-panel" onSubmit={submitReferral}>
              <h3>Create referral record</h3>
              <label>Patient<select required value={referralForm.child_id} onChange={e => setReferralForm({ ...referralForm, child_id: e.target.value })}><option value="">Select patient</option>{patients.map(p => <option key={p.id} value={p.id}>{p.display_name}</option>)}</select></label>
              <label>Specialty<input required value={referralForm.specialty} onChange={e => setReferralForm({ ...referralForm, specialty: e.target.value })} placeholder="e.g. developmental paediatrics" /></label>
              <label>Clinical reason<textarea required value={referralForm.reason} onChange={e => setReferralForm({ ...referralForm, reason: e.target.value })} /></label>
              <label>Destination<input value={referralForm.destination} onChange={e => setReferralForm({ ...referralForm, destination: e.target.value })} /></label>
              <button className="primary">Save referral</button>
            </form>
            <RecordList title="Referral records" rows={referrals} patients={patients} />
          </section>
        )}

        {page === 'reports' && isDoctor && (
          <section className="page-content"><h2>Parent progress reports</h2><p className="muted">Review parent-submitted reports and follow-up status.</p><RecordList title="Submitted progress reports" rows={reports} patients={patients} /></section>
        )}

        {isParent && page === 'overview' && (
          <section className="page-content">
            <div className="welcome-row">
              <div><div className="eyebrow">FAMILY WORKSPACE</div><h2>Welcome, {profile.full_name || 'Parent'}</h2><p>Follow your child's care plan, activities and appointments in one place.</p></div>
              <span className="status-chip"><span className="status-dot" /> Secure session</span>
            </div>
            <div className="stats-grid">
              {[
                ['My children', patients.length, Users],
                ['Active activities', assignments.filter(a => a.status === 'active').length, Gamepad2],
                ['Appointments', appointments.length, CalendarDays],
                ['Open concerns', complaints.filter(c => !['closed', 'completed', 'resolved'].includes(c.status)).length, FileText]
              ].map(([label, value, Icon]) => (
                <div className="stat-card" key={label}><div className="stat-icon"><Icon size={20} /></div><span>{label}</span><strong>{count(value)}</strong></div>
              ))}
            </div>
            <section className="panel"><p>Use Contact care team to message your child's doctor and Assigned activities to release activities to your child.</p></section>
          </section>
        )}

        {isChild && page === 'overview' && (
          <section className="page-content child-world child-home">
            <div className="kid-welcome">
              <div><span className="kid-kicker">YOUR NEUROBLOOM PLAY WORLD</span><h2>Welcome, {profile.full_name || 'superstar'}!</h2><p>Your next little adventure is waiting. Pick an activity that your parent has made ready for you. You can take your time and enjoy each challenge.</p><button className="primary" onClick={() => setPage('games')}>Explore my activities <ChevronRight size={17} /></button></div>
              <div className="kid-welcome-art" aria-hidden="true">Welcome!</div>
            </div>
            <div className="child-home-note"><span>♥</span><div><strong>Every try is a great try.</strong><p>There is no rush and no need to get everything right. Have fun, and take a break whenever you want.</p></div></div>
          </section>
        )}

        {isParent && page === 'appointments' && (
          <section className="page-content"><RecordList title="Appointments" rows={appointments.map(a => ({ ...a, title: (a.appointment_type || 'Appointment') + (a.scheduled_at ? ' - ' + new Date(a.scheduled_at).toLocaleString() : '') }))} patients={patients} /></section>
        )}
        {isParent && page === 'careplans' && (
          <section className="page-content"><RecordList title="Care plans" rows={carePlans} patients={patients} /></section>
        )}
        {isParent && page === 'prescriptions' && (
          <section className="page-content">
            <ParentPrescriptionList rows={prescriptions} patients={patients} />
          </section>
        )}
        {isParent && page === 'reports' && (
          <section className="page-content"><RecordList title="Progress reports" rows={reports} patients={patients} /></section>
        )}

        {page === 'resources' && !isChild && (
          <section className="page-content">
            {isParent ? (
              <>
                <div className="notice warning"><AlertTriangle size={18} /> If someone is in immediate danger, call emergency services. These contacts do not replace local emergency guidance.</div>
                <div className="family-safety-grid">
                  <article className="family-safety-card emergency"><span>INDIA  |  EMERGENCY</span><h2>112</h2><p>Pan-India emergency response number for urgent police, fire or medical assistance.</p><a href="tel:112">Call 112</a><a className="safety-reference" href="https://www.mha.gov.in/emergency-response-support-system-erss" target="_blank" rel="noreferrer">Official emergency information</a></article>
                  <article className="family-safety-card"><span>CHILD SAFETY</span><h2>1098</h2><p>Child Helpline for children who need care, protection or urgent support.</p><a href="tel:1098">Call 1098</a><a className="safety-reference" href="https://www.wcd.gov.in/offerings/child-helpline-1098" target="_blank" rel="noreferrer">Official Child Helpline information</a></article>
                  <article className="family-safety-card"><span>FAMILY SAFETY PLAN</span><h2>Trusted contacts</h2><p>Keep a short list of trusted relatives, caregivers and nearby support people accessible to every caregiver.</p><p className="muted">Add your family's own contacts to your phone and share the plan with caregivers.</p></article>
                </div>
              </>
            ) : (
              <>
                <div className="notice warning"><AlertTriangle size={18} /> Resources support professional reference and education. They do not replace current local clinical guidelines, emergency services or professional judgment.</div>
                <div className="resource-grid">{resources.map(r => <a className="resource-card" key={r.name} href={r.url} target="_blank" rel="noreferrer"><span>{r.region}</span><h3>{r.name} <ExternalLink size={14} /></h3><p>{r.description}</p></a>)}</div>
              </>
            )}
          </section>
        )}

        {page === 'admin-patients' && isAdmin && (
          <section className="page-content">
            <div className="section-toolbar">
              <div><h2>Register a patient and assign care</h2>
                <p>Create a unique patient ID, link a parent account and optionally assign an active verified doctor.</p>
              </div>
            </div>
            <form className="panel form-panel" onSubmit={registerPatient}>
              <label>Child's full name
                <input required value={patientForm.display_name}
                  onChange={e => setPatientForm({ ...patientForm, display_name: e.target.value })} />
              </label>
              <div className="form-row">
                <label>Date of birth
                  <input type="date" value={patientForm.date_of_birth}
                    onChange={e => setPatientForm({ ...patientForm, date_of_birth: e.target.value })} />
                </label>
                <label>Sex (optional)
                  <select value={patientForm.sex}
                    onChange={e => setPatientForm({ ...patientForm, sex: e.target.value })}>
                    <option value="">Not specified</option>
                    <option value="female">Female</option>
                    <option value="male">Male</option>
                    <option value="other">Other</option>
                    <option value="prefer_not_to_say">Prefer not to say</option>
                  </select>
                </label>
              </div>
              <label>Parent / guardian account
                <select required value={patientForm.guardian_id}
                  onChange={e => setPatientForm({ ...patientForm, guardian_id: e.target.value })}>
                  <option value="">Select an active parent account</option>
                  {parentAccounts.map(u => <option key={u.id} value={u.id}>
                    {u.full_name || 'Unnamed parent'}  |  {u.email}
                  </option>)}
                </select>
              </label>
              <label>Assign verified doctor (optional)
                <select value={patientForm.doctor_id}
                  onChange={e => setPatientForm({ ...patientForm, doctor_id: e.target.value })}>
                  <option value="">Assign later</option>
                  {verifiedDoctors.filter(d =>
                    doctorVerifications.some(v =>
                      v.doctor_id === d.id && v.verification_status === 'verified'
                    )
                  ).map(d => <option key={d.id} value={d.id}>
                    {d.full_name || 'Doctor'}  |  {d.email}
                  </option>)}
                </select>
              </label>
              <label>Administrative notes (optional)
                <textarea value={patientForm.notes}
                  onChange={e => setPatientForm({ ...patientForm, notes: e.target.value })} />
              </label>
              <button className="primary" disabled={busy || !parentAccounts.length}>
                <Plus size={16} /> {busy ? 'Registering ... ' : 'Register patient'}
              </button>
              {!parentAccounts.length && <p className="muted">No active parent accounts are available. A parent must register first.</p>}
            </form>
            <div className="panel table-panel">
              <h3>Registered patients</h3>
              <table><thead><tr><th>Patient</th><th>Unique patient ID</th><th>Date of birth</th></tr></thead>
                <tbody>
                  {patients.map(p => <tr key={p.id}>
                    <td>{p.display_name}</td><td><code>{p.patient_code}</code></td>
                    <td>{p.date_of_birth || 'Not provided'}</td>
                  </tr>)}
                  {!patients.length && <tr><td colSpan="3" className="empty-cell">No patients registered yet.</td></tr>}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {page === 'admin-doctors' && isAdmin && (
          <section className="page-content">
            <h2>Doctor credential verification</h2><p className="muted">Review registration information and supporting evidence before granting clinical access.</p>
            <div className="panel table-panel"><table><thead><tr><th>Legal name</th><th>Qualification</th><th>Registration</th><th>Council</th><th>Jurisdiction</th><th>Status</th><th>Action</th></tr></thead><tbody>
              {doctorVerifications.map(d => <tr key={d.id}><td>{d.legal_name}</td><td>{d.qualification}</td><td>{d.registration_number}</td><td>{d.medical_council}</td><td>{d.jurisdiction}</td><td><Status value={d.verification_status} /></td><td>{d.verification_status === 'pending' ? <div className="action-row"><button className="small-button" onClick={() => reviewDoctor(d.id, 'verified')}>Verify</button><button className="small-button danger" onClick={() => reviewDoctor(d.id, 'rejected')}>Reject</button></div> : 'Reviewed'}</td></tr>)}
              {!doctorVerifications.length && <tr><td colSpan="7" className="empty-cell">No verification applications.</td></tr>}
            </tbody></table></div>
          </section>
        )}

        {page === 'admin-users' && isAdmin && (
          <section className="page-content">
            <h2>User and account management</h2><p className="muted">Restrict role changes to authorized administrators. Verify professional credentials separately.</p>
            <div className="panel table-panel"><table><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Account status</th><th>Change role</th><th>Account</th></tr></thead><tbody>
              {users.map(u => <tr key={u.id}><td>{u.full_name}</td><td>{u.email}</td><td><Status value={u.role} /></td><td><Status value={u.account_status} /></td><td><span className="muted">Role changes restricted</span></td><td><select disabled={u.id === session.user.id} value={u.account_status} onChange={e => updateUser(u.id, 'account_status', e.target.value)}><option value="active">Active</option><option value="pending">Pending</option><option value="suspended">Suspended</option><option value="rejected">Rejected</option></select></td></tr>)}
            </tbody></table></div>
          </section>
        )}

        {page === 'admin-audit' && isAdmin && (
          <section className="page-content"><h2>Audit and security events</h2><p className="muted">Review recorded events. This view is subject to your audit-log RLS policy.</p><RecordList title="Recent audit events" rows={auditLogs} patients={[]} /></section>
        )}

        {page === 'admin-games' && isAdmin && (
          <section className="page-content"><h2>Game catalogue governance</h2><p className="muted">Publishing controls for the existing game catalogue.</p><div className="panel table-panel"><table><thead><tr><th>Code</th><th>Name</th><th>Category</th><th>Published</th><th>Control</th></tr></thead><tbody>{games.map(g => <tr key={g.id}><td>{g.game_code}</td><td>{g.name}</td><td>{g.skill_category}</td><td><Status value={g.is_published ? 'published' : 'unpublished'} /></td><td><button className="small-button" onClick={() => publishGame(g.id, g.is_published)}>{g.is_published ? 'Unpublish' : 'Publish'}</button></td></tr>)}</tbody></table></div></section>
        )}
      </main>
    </div>
  )
}

function ParentPrescriptionList({ rows = [], patients = [] }) {
  const patientName = id => patients.find(p => p.id === id)?.display_name || 'Child'
  const date = value => value ? new Date(value).toLocaleDateString() : 'Date not recorded'
  if (!rows.length) return <section className="panel record-panel"><div className="panel-heading"><h3>Prescriptions</h3><span>0 records</span></div><p className="empty-cell">No prescriptions are available for your family yet.</p></section>
  return (
    <section className="parent-prescription-list">
      <div className="panel-heading"><div><h2>Prescriptions and care instructions</h2><p>Review the details shared by your child's care team.</p></div><span>{rows.length} records</span></div>
      {rows.map(item => (
        <article className="panel parent-prescription-card" key={item.id}>
          <div className="prescription-card-heading"><div><span className="prescription-type">{String(item.prescription_type || 'other').replaceAll('_', ' ')}</span><h3>{item.title || 'Prescription'}</h3><p>{patientName(item.child_id)}  |  Created {date(item.created_at)}</p></div><Status value={item.status} /></div>
          <div className="prescription-instructions"><h4>Instructions</h4><p>{item.instructions || 'No additional instructions were recorded.'}</p></div>
          {item.prescription_type === 'medication' && (
            <div className="prescription-medication"><h4>Medication details</h4><dl>
              {[["Medication", item.medication_name], ["Dosage", item.dosage], ["Route", item.route], ["Frequency", item.frequency], ["Duration", item.duration]].filter(([, value]) => value).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl></div>
          )}
          <div className="prescription-footer"><span>Version {item.version || 1}</span>{item.signed_at ? <span>Signed {date(item.signed_at)}</span> : <span className="draft-note">Not signed / issued yet  -  confirm with the treating clinician before acting on a draft.</span>}</div>
        </article>
      ))}
    </section>
  )
}

function Status({ value }) {
  return <span className={`status-label ${String(value).toLowerCase()}`}>{value || 'unknown'}</span>
}

function RecordList({ title, rows = [], patients = [] }) {
  const patientName = id => patients.find(p => p.id === id)?.display_name || id || '—'

  return (
    <section className="panel record-panel">
      <div className="panel-heading">
        <h3>{title}</h3>
        <span>{rows.length} records</span>
      </div>
      {!rows.length ? <p className="empty-cell">No records available.</p> : rows.map(r => {
        const isGameSession = r.completion_status && Object.prototype.hasOwnProperty.call(r, 'attempts')
        const attempts = Number(r.attempts || 0)
        const correct = Number(r.correct_responses || 0)
        const accuracy = attempts > 0 ? Math.round(correct / attempts * 100) : 0
        const date = r.completed_at || r.started_at || r.created_at
        const recordTitle = r.title || r.subject || r.action || r.specialty ||
          r.game_catalog?.name || r.game_id || r.parent_summary ||
          r.clinician_assessment || r.name || 'Record'

        return (
          <div className="record-row" key={r.id}>
            <div>
              <strong>{recordTitle}</strong>
              <span>{patientName(r.child_id)}</span>
              {isGameSession && (
                <small>
                  {attempts} attempts · {correct} correct · {accuracy}% accuracy
                  {' · '}{Number(r.hints_used || 0)} hints
                  {' · '}{Math.round(Number(r.duration_seconds || 0))} seconds
                </small>
              )}
            </div>
            <div>
              <Status value={r.status || r.verification_status || r.completion_status || 'recorded'} />
              <small>{date ? new Date(date).toLocaleString() : ''}</small>
            </div>
          </div>
        )
      })}
    </section>
  )
}
export default App


