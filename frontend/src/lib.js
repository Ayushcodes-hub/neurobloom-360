
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:8000'
).replace(/\/$/, '')

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null

function requireSupabase() {
  if (!supabase) {
    throw new Error('Supabase is not configured. Check frontend/.env.')
  }
  return supabase
}

export async function getSession() {
  const client = requireSupabase()
  const { data, error } = await client.auth.getSession()

  if (error) throw error
  return data.session
}

export async function signIn(email, password) {
  const client = requireSupabase()

  const { data, error } = await client.auth.signInWithPassword({
    email,
    password,
  })

  if (error) throw error
  return data
}

export async function signUp(email, password, fullName) {
  const client = requireSupabase()

  const { data, error } = await client.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
    },
  })

  if (error) throw error
  return data
}

export async function signOut() {
  const client = requireSupabase()
  const { error } = await client.auth.signOut()

  if (error) throw error
}

export async function apiRequest(path, options = {}) {
  const session = await getSession()

  const headers = {
    Accept: 'application/json',
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(options.headers || {}),
  }

  if (session?.access_token) {
    headers.Authorization = `Bearer ${session.access_token}`
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  })

  const contentType = response.headers.get('content-type') || ''
  const result = contentType.includes('application/json')
    ? await response.json()
    : await response.text()

  if (!response.ok) {
    const message =
      typeof result === 'object'
        ? result.detail || result.message || result.error
        : result

    throw new Error(message || `Request failed (${response.status})`)
  }

  return result
}

export const api = {
  me: () => apiRequest('/api/me'),

  dashboard: () => apiRequest('/api/dashboard'),

  activities: () => apiRequest('/api/activities'),

  saveSession: (session) =>
    apiRequest('/api/sessions', {
      method: 'POST',
      body: JSON.stringify(session),
    }),

  progress: (childId) =>
    apiRequest(`/api/progress/${encodeURIComponent(childId)}`),

  recommend: (payload) =>
    apiRequest('/api/ai/recommend', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  parentChildren: () => apiRequest('/api/parent/children'),

  therapistChildren: () => apiRequest('/api/therapist/children'),

  adminUsers: () => apiRequest('/api/admin/users'),
}
