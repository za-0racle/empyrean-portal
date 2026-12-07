const videoId = /^[A-Za-z0-9_-]{11}$/
export function youtubeVideoId(value) {
 let url
 try { url = new URL(value) } catch { return null }
 if (url.protocol !== 'https:' || url.username || url.password || url.port) return null
 const host=url.hostname.toLowerCase(), parts=url.pathname.split('/').filter(Boolean)
 let id
 if (host === 'youtu.be' && parts.length === 1) id=parts[0]
 else if (['youtube.com','www.youtube.com','m.youtube.com'].includes(host)) {
  if (url.pathname === '/watch') id=url.searchParams.get('v')
  else if (parts.length === 2 && ['embed','shorts'].includes(parts[0])) id=parts[1]
 } else if (host === 'www.youtube-nocookie.com' && parts.length === 2 && parts[0] === 'embed') id=parts[1]
 return videoId.test(id || '') ? id : null
}
export function youtubeEmbedUrl(value) { const id=youtubeVideoId(value); return id ? `https://www.youtube-nocookie.com/embed/${id}` : null }
export function meetingUrl(value, provider) {
 let url
 try { url=new URL(value) } catch { return null }
 if (url.protocol !== 'https:' || url.username || url.password || url.port) return null
 const host=url.hostname.toLowerCase()
 const allowed=provider === 'zoom' ? (host === 'zoom.us' || host.endsWith('.zoom.us')) : provider === 'google_meet' ? host === 'meet.google.com' : false
 return allowed ? url.href : null
}
