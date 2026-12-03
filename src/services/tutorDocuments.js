import { supabase } from '../lib/supabase.js'
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const types = { 'application/pdf':'pdf', 'image/jpeg':'jpg', 'image/png':'png' }
export async function uploadTutorDocument({ userId, applicationId, category, file }, client = supabase) {
 if (!uuid.test(userId) || !uuid.test(applicationId) || !['cv','qualification','certification'].includes(category) || !types[file?.type] || file.size < 1 || file.size > 10485760) throw new Error('Invalid document or file size.')
 const path = `${userId}/${applicationId}/${crypto.randomUUID()}.${types[file.type]}`
 const { error } = await client.storage.from('tutor-documents').upload(path,file,{contentType:file.type,upsert:false})
 if (error) throw new Error('Unable to upload document.')
 const { error: metadataError } = await client.from('tutor_documents').insert({application_id:applicationId,category,object_path:path,original_filename:file.name,file_size:file.size,mime_type:file.type})
 if (metadataError) throw new Error('Document uploaded but registration failed; contact support. Do not retry until it is reviewed.')
 return path
}
export async function getTutorDocumentLink(path, client = supabase) {
 if (typeof path !== 'string' || path.length > 500 || path.includes('..')) throw new Error('Invalid document path.')
 const { data, error } = await client.storage.from('tutor-documents').createSignedUrl(path,60)
 if (error || !data?.signedUrl) throw new Error('Unable to open document.')
 return data.signedUrl
}
