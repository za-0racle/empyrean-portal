import { supabase } from '../lib/supabase.js'
export async function getResourcesByCourseIds(ids) {
  if (!ids.length) return []
  const { data, error } = await supabase.from('resources').select('id, title, url, type, course_id').in('course_id', ids)
  if (error) throw new Error('Unable to load resources.')
  return data || []
}

export async function publishResource({ title, url, type, courseId }) {
  const cleanTitle = typeof title === 'string' ? title.trim() : ''
  let parsed
  try { parsed = new URL(url) } catch { throw new Error('Enter a valid resource URL.') }
  if (!cleanTitle || !['http:', 'https:'].includes(parsed.protocol) || !['video', 'pdf', 'assignment', 'link'].includes(type) || !/^\d+$/.test(String(courseId)) || Number(courseId) <= 0) throw new Error('Check the resource details and try again.')
  try {
    const { error } = await supabase.from('resources').insert([{ title: cleanTitle, url: parsed.href, type, course_id: courseId }])
    if (error) throw error
  } catch { throw new Error('Unable to publish this resource. Please try again.') }
}
