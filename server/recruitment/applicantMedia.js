import { randomUUID } from 'node:crypto'
import { processApplicantImage } from './imageProcessing.js'

// Adapters must be trusted server-side services. No default adapter or client credentials are accepted.
export function createApplicantMediaService({ authenticate, repository, storage, cleanupQueue }) {
 if (![authenticate,repository,storage,cleanupQueue].every(Boolean)) throw new Error('Secure media infrastructure is unavailable.')
 async function authorize(token, applicationId, editable = true) {
  const user = await authenticate(token)
  if (!user?.id) throw new Error('Authentication required.')
  const application = await repository.getApplication(applicationId)
  if (!application || application.applicant_id !== user.id || (editable && !['draft','additional_information_required'].includes(application.status))) throw new Error('Media access denied.')
  return user
 }
 async function enqueue(path) { await cleanupQueue.enqueue({path,reason:'unreferenced-media'}) }
 return {
  async save({token,applicationId,category,captureMethod,bytes}) {
   const user = await authorize(token,applicationId)
   if (!({photo:['camera','upload'],signature:['drawing','upload']}[category] || []).includes(captureMethod)) throw new Error('Invalid capture method.')
   const image = await processApplicantImage(bytes,category)
   const path = `${user.id}/${applicationId}/${category}/${randomUUID()}.${category === 'photo' ? 'jpg' : 'png'}`
   // All storage writes, activation and cleanup must share the same path lock.
   // Without a real distributed lock adapter, do not activate file collection.
   if (typeof repository.withMediaPathLock !== 'function') throw new Error('Atomic media infrastructure is unavailable.')
   return repository.withMediaPathLock(path, async () => {
    await enqueue(path)
    await storage.putPrivate(path,image.bytes,image.mimeType)
    // The repository must lock the application, recheck ownership and status,
    // atomically replace the active row, and enqueue the previous path.
    const result = await repository.replaceVerifiedMedia({applicationId,applicantId:user.id,category,captureMethod,path,...image,bytes:undefined})
    if (!result) throw new Error('Media could not be saved.')
    return result
   })
  },
  async preview({token,applicationId,category}) {
   const user = await authorize(token,applicationId,false)
   const media = await repository.getActiveMedia(applicationId,user.id,category)
   if (!media || media.processing_status !== 'verified') throw new Error('Media is unavailable.')
   return storage.createSignedUrl(media.object_path,60)
  },
  async remove({token,applicationId,category}) {
   const user = await authorize(token,applicationId)
   // The adapter must lock the application and ensure the media is not referenced by a declaration.
   return repository.deactivateMediaAndQueueCleanup(applicationId,user.id,category)
  },
 }
}
export async function cleanupUnreferencedMedia(job,{repository,storage}) {
 // The adapter must serialize this entire check-and-delete with every media activation.
 // A separate "is referenced" query followed by deletion is vulnerable to races.
 if (typeof repository.withMediaPathLock !== 'function') throw new Error('Atomic cleanup infrastructure is unavailable.')
 return repository.withMediaPathLock(job.path, async isReferenced => {
  if (await isReferenced()) return 'retained'
  await storage.removeIfUnreferenced(job.path)
  return 'removed'
 })
}
