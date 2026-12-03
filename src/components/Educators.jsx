const educators = [
  { name: 'Oluranti Akintunde', image: '/Tutor3.jpg', role: 'CEO & Founder', specialty: 'GCSE English Specialist', bio: 'Develops learning strategies to support students in their English studies.', icons: ['linkedin', 'email'] },
  { name: 'Khaleed O. Adedokun', image: '/khaleed.jpg', role: 'Coding Instructor', specialty: 'STEAM & Robotics Educator', bio: 'Teaches coding and computational thinking, including Python, JavaScript, block coding and generative AI.', icons: ['github', 'linkedin'] },
  { name: 'Iyanuoluwa Awomeju', image: '/Tutor4.jpg', role: 'Virtual Administrative Assistant' },
]

export default function Educators() {
  return <div className="tutor-slider" role="region" aria-label="Educator cards; scroll horizontally on smaller screens" tabIndex={0}>{educators.map(person => <article className="tutor-card" key={person.name}>
    <div className="tutor-image"><img src={person.image} alt={person.name} loading="lazy" /></div>
    <div className="tutor-info"><span className="tutor-badge">{person.role}</span><h3>{person.name}</h3>{person.specialty && <p className="specialty">{person.specialty}</p>}{person.bio && <p className="bio">{person.bio}</p>}{person.icons && <div className="tutor-social" aria-label="Social profiles are not yet available">{person.icons.map(icon => <span key={icon} className="tutor-social-placeholder" aria-hidden="true"><i className={icon === 'email' ? 'fas fa-envelope' : `fab fa-${icon}`}></i></span>)}</div>}</div>
  </article>)}</div>
}
