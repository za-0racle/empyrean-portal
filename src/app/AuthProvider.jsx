import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { supabase } from '../lib/supabase.js'
import { resolveWorkspace } from '../services/workspaceResolution.js'
import { createAuthController } from './authController.js'

const AuthContext = createContext(null)
export function AuthProvider({ children }) {
  const [state, setState] = useState({ status: 'loading', user: null, session: null, profile: null, error: null })
  const controller = useRef(null)
  useEffect(() => {
    const current = createAuthController(resolveWorkspace, setState)
    controller.current = current
    const timers = new Set()
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      const complete = current.begin(session)
      const timer = setTimeout(() => { timers.delete(timer); void complete() }, 0)
      timers.add(timer)
    })
    return () => { current.dispose(); timers.forEach(clearTimeout); subscription.unsubscribe(); if (controller.current === current) controller.current = null }
  }, [])
  const refreshProfile = useCallback(() => { const complete = controller.current?.begin(state.session); if (complete) void complete() }, [state.session])
  const signIn = useCallback((credentials) => supabase.auth.signInWithPassword(credentials), [])
  const signOut = useCallback(() => supabase.auth.signOut(), [])
  return <AuthContext.Provider value={{ ...state, refreshProfile, signIn, signOut }}>{children}</AuthContext.Provider>
}
export function useAuth() { return useContext(AuthContext) }
