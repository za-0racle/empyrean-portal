import { supabase } from '../lib/supabase.js'
export async function getInstructorProfile(profileId, client = supabase) {
 const { data, error } = await client.from('instructor_profiles').select('*').eq('profile_id', profileId).maybeSingle()
 if (error) throw new Error('Unable to load instructor profile.')
 return data
}
