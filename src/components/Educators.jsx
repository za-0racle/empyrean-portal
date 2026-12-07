import { socialProfiles } from '../config/site.js'
import { useEffect, useRef, useState } from 'react'

const educators = [
  { name: 'Oluranti Akintunde', image: '/Tutor3.jpg', role: 'CEO & Founder', specialty: 'GCSE English Specialist', bio: 'Develops learning strategies to support students in their English studies.', social: socialProfiles },
  { name: 'Khaleed O. Adedokun', image: '/khaleed.jpg', role: 'Coding Instructor', specialty: 'STEAM & Robotics Educator', bio: 'Teaches coding and computational thinking, including Python, JavaScript, block coding and generative AI.', icons: ['github', 'linkedin'] },
  { name: 'Iyanuoluwa Awomeju', image: '/Tutor4.jpg', role: 'Virtual Administrative Assistant', bio: 'Supports the Empyrean team with administrative coordination and communication.', icons: ['linkedin', 'email'] },
]

export default function Educators() {
  const slider = useRef(null)
  const [active, setActive] = useState(0)
  useEffect(() => {
    const element = slider.current
    let frame
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const center = element.getBoundingClientRect().left + element.clientWidth / 2
        const cards = [...element.querySelectorAll('.tutor-card')]
        let nearest = 0
        let distance = Infinity
        cards.forEach((card, index) => {
          const rect = card.getBoundingClientRect()
          const next = Math.abs(rect.left + rect.width / 2 - center)
          if (next < distance) { distance = next; nearest = index }
        })
        setActive(nearest)
      })
    }
    element.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { element.removeEventListener('scroll', update); window.removeEventListener('resize', update); cancelAnimationFrame(frame) }
  }, [])
  function goTo(index) {
    const target = slider.current.querySelectorAll('.tutor-card')[index]
    if (!target) return
    const element = slider.current
    const left = element.scrollLeft + target.getBoundingClientRect().left + target.getBoundingClientRect().width / 2 - (element.getBoundingClientRect().left + element.clientWidth / 2)
    element.scrollTo({ left, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  return <div className="tutor-carousel"><div ref={slider} className="tutor-slider" role="region" aria-label="Educator cards; scroll horizontally on smaller screens" tabIndex={0}>{educators.map((person, index) => <article className={`tutor-card ${index === active ? 'is-current' : ''}`} key={person.name}>
    <div className="tutor-image"><img src={person.image} alt={person.name} loading="lazy" /></div>
    <div className="tutor-info"><span className="tutor-badge">{person.role}</span><h3>{person.name}</h3>{person.specialty && <p className="specialty">{person.specialty}</p>}{person.bio && <p className="bio">{person.bio}</p>}{person.social && <div className="tutor-social" aria-label={`${person.name} social links`}>{person.social.map(profile => <a key={profile.label} href={profile.url} target="_blank" rel="noopener noreferrer" aria-label={profile.label} title={profile.label}><i className={`fab ${profile.icon}`} aria-hidden="true"></i></a>)}</div>}{person.icons && <div className="tutor-social" aria-label="Social profiles are not yet available">{person.icons.map(icon => <span key={icon} className="tutor-social-placeholder" aria-hidden="true"><i className={icon === 'email' ? 'fas fa-envelope' : `fab fa-${icon}`}></i></span>)}</div>}</div>
  </article>)}</div><div className="tutor-controls" aria-label="Educator carousel controls"><button type="button" onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Previous educator"><i className="fas fa-arrow-left" aria-hidden="true"></i></button><span aria-live="polite">{active + 1} / {educators.length}</span><button type="button" onClick={() => goTo(active + 1)} disabled={active === educators.length - 1} aria-label="Next educator"><i className="fas fa-arrow-right" aria-hidden="true"></i></button></div></div>
}
