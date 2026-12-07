import { supabase } from '../lib/supabase.js'
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
export function validateCourse(input) {
 const title = typeof input.title === 'string' ? input.title.trim() : ''
 if (!title || title.length > 150) throw new Error('Enter a course title of up to 150 characters.')
 const instructor = input.instructor_id || null
 if (instructor && !uuid.test(instructor)) throw new Error('Select a valid instructor.')
 return { title, instructor_id: instructor }
}
export async function listAdminCourses({search='',page=0,pageSize=10}={}, client=supabase) {
 if (!Number.isInteger(page) || page < 0 || !Number.isInteger(pageSize) || pageSize < 1 || pageSize > 50) throw new Error('Invalid page.')
 const term=String(search).trim().slice(0,100).replace(/[\\%_]/g,'\\$&')
 let query=client.from('courses').select('id,title,instructor_id,created_at',{count:'exact'}).order('title').order('id').range(page*pageSize,page*pageSize+pageSize-1)
 if (term) query=query.ilike('title',`%${term}%`)
 const {data,count,error}=await query
 if (error) throw new Error('Unable to load courses.')
 return {courses:data || [],count:count ?? 0}
}
export async function listAdminInstructors(client=supabase) {
 const {data,error}=await client.from('profiles').select('id,full_name').eq('role','instructor').order('full_name')
 if (error) throw new Error('Unable to load instructors.')
 return data || []
}
export async function saveAdminCourse(input, client=supabase) {
 const values=validateCourse(input)
 if (values.instructor_id) {
  const {data,error}=await client.from('profiles').select('id').eq('role','instructor').eq('id',values.instructor_id).maybeSingle()
  if (error || !data) throw new Error('The selected instructor is unavailable.')
 }
 let query
 if (input.id != null) {
  if (!/^\d+$/.test(String(input.id)) || Number(input.id) < 1) throw new Error('Invalid course.')
  query=client.from('courses').update(values).eq('id',input.id)
 } else query=client.from('courses').insert(values)
 const {data,error}=await query.select('id,title,instructor_id').single()
 if (error || !data) throw new Error('Unable to save the course. Please try again.')
 return data
}
