import { supabase } from '../lib/supabase.js'
import { roles } from '../config/site.js'

export async function getProfile(userId) {
  const { data, error } = await supabase.from('profiles').select('id, role').eq('id', userId).maybeSingle()
  if (error || !data || !roles.includes(data.role)) throw new Error('Unable to verify your account permissions.')
  return data
}
