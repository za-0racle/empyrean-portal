import { supabase } from '../lib/supabase.js'
export async function getAuditLog(client = supabase) {
 const { data, error } = await client.from('audit_logs').select('id,actor_id,action,entity_type,entity_id,metadata,created_at').order('created_at',{ascending:false}).limit(25)
 if (error) throw new Error('Unable to load audit log.')
 return data
}
