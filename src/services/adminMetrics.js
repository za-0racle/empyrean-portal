import { supabase } from '../lib/supabase.js'
export async function getAdminCounts(client = supabase) {
  const requests = [['learners','profiles','student'], ['instructors','profiles','instructor'], ['courses','courses',null], ['enrolments','enrollments',null]]
  return Object.fromEntries(await Promise.all(requests.map(async ([key,table,role]) => {
    try {
      let query = client.from(table).select('*', { count:'exact', head:true })
      if (role) query = query.eq('role', role)
      const { count, error } = await query
      return [key, error || count == null ? null : count]
    } catch { return [key, null] }
  })))
}
