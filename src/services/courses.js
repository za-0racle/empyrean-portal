import { supabase } from '../lib/supabase.js'
export async function getCoursesByIds(ids) {
  if (!ids.length) return []
  const { data, error } = await supabase.from('courses').select('id, title').in('id', ids)
  if (error) throw new Error('Unable to load courses.')
  return data || []
}
export async function getInstructorCourses(userId) {
  const { data, error } = await supabase.from('courses').select('id, title').eq('instructor_id', userId)
  if (error) throw new Error('Unable to load courses.')
  return data || []
}
