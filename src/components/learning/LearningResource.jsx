import { youtubeEmbedUrl } from '../../services/externalLearning.js'
export default function LearningResource({ resource }) {
 let safeUrl
 try { const parsed=new URL(resource.url); if (['http:','https:'].includes(parsed.protocol) && !parsed.username && !parsed.password) safeUrl=parsed.href } catch { return null }
 if (!safeUrl) return null
 const embed=resource.type === 'video' ? youtubeEmbedUrl(safeUrl) : null
 if (!embed) return <a className="res-link" href={safeUrl} target="_blank" rel="noopener noreferrer">{resource.title}</a>
 return <details className="recorded-lesson"><summary>{resource.title}</summary><div className="recorded-lesson-frame"><iframe src={embed} title={resource.title} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div><p><a href={safeUrl} target="_blank" rel="noopener noreferrer">Open video on YouTube</a></p></details>
}
