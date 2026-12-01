// The generation is invalidated synchronously when an auth event arrives.
export function createAuthController(loadProfile, publish) {
  let generation = 0
  let disposed = false
  function begin(session) {
    const current = ++generation
    if (!session?.user) {
      publish({ status: 'ready', user: null, session: null, profile: null, error: null })
      return async () => {}
    }
    publish({ status: 'loading', user: session.user, session, profile: null, error: null })
    return async () => {
      if (disposed || current !== generation) return
      try {
        const profile = await loadProfile(session.user.id)
        if (!disposed && current === generation) publish({ status: 'ready', user: session.user, session, profile, error: null })
      } catch {
        if (!disposed && current === generation) publish({ status: 'error', user: session.user, session, profile: null, error: 'We could not verify your account. Please try again.' })
      }
    }
  }
  return { begin, dispose() { disposed = true; generation++ } }
}
