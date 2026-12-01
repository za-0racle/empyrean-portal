import { supabase } from '../lib/supabase.js'
export async function getEnrolledCourseIds(userId) {
  const { data, error } = await supabase.from('enrollments').select('course_id').eq('student_id', userId)
  if (error) throw new Error('Unable to load enrollments.')
  return [...new Set((data || []).map(row => row.course_id))]
}
