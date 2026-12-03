import { supabase } from '../lib/supabase.js'
export async function getLearnerProfile(profileId, client = supabase) {
 const { data, error } = await client.from('learner_profiles').select('*').eq('profile_id', profileId).maybeSingle()
 if (error) throw new Error('Unable to load learner profile.')
 return data
}
export async function saveLearnerProfile(profile, client = supabase) {
 const allowed = ['profile_id','telephone','country','time_zone','educational_level','curriculum','learning_preferences']
 const payload = Object.fromEntries(allowed.filter(key => profile[key] !== undefined).map(key => [key, profile[key]]))
 const { error } = await client.from('learner_profiles').upsert(payload)
 if (error) throw new Error('Unable to save learner profile.')
}
