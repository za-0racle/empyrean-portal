import { useEffect, useRef } from 'react'
export default function Reviews() {
  const slider = useRef(null)
  useEffect(() => {
    if (window.innerWidth >= 992 || !window.IntersectionObserver) return
    const observer = new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle('focused-review', entry.isIntersecting)), { root: slider.current, threshold: 0.5, rootMargin: '0px -10% 0px -10%' })
    slider.current.querySelectorAll('.review-card').forEach(card => observer.observe(card))
    return () => observer.disconnect()
  }, [])
  const reviews = [
    {
      name: "Mrs. Elizabeth W.",
      location: "London, UK",
      flag: "🇬🇧",
      role: "Parent",
      text: "Finding a tutor who understands the UK curriculum but makes it fun was hard until we found Empyrean. My son's confidence in Math has tripled.",
      subject: "GCSE Maths",
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop",
      project: null
    },
    {
      name: "Toluwalase A.",
      location: "Lagos, NG",
      flag: "🇳🇬",
      role: "Student",
      text: "Masters in Python felt like a dream, but Khaleed broke down the logic so simply. I just finished my first Generative AI chatbot!",
      subject: "Coding & AI",
      img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop",
      project: "View Chatbot Project"
    },
    {
      name: "Sarah J.",
      location: "Manchester, UK",
      flag: "🇬🇧",
      role: "Student",
      text: "I was struggling with my English Literature essays. Abiola helped me find my voice. I went from a Grade 5 to a Grade 9 in just two terms!",
      subject: "IGCSE English",
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
      project: "View Essay Portfolio"
    }
  ];

  return <section id="reviews" className="reviews-section"><div className="container"><div className="section-header"><span className="subtitle">Board Of Excellence</span><h2 className="vibrant-title">Global Success Stories</h2><p>Join hundreds of students from across the globe achieving excellence with Empyrean.</p></div><div className="reviews-slider" id="reviews-slider" ref={slider}>{reviews.map(rev => <div className="review-card" key={rev.name}><div className="review-header"><div className="stars">{[1,2,3,4,5].map(i => <i className="fas fa-star" key={i}></i>)}</div><p className="review-text">"{rev.text}"</p></div><div className="review-footer"><img src={rev.img} alt={rev.name} className="reviewer-img" /><div className="reviewer-meta"><div className="name-row"><strong>{rev.name}</strong><span className="verified-badge"><i className="fas fa-check-circle"></i></span></div><span className="location">{rev.flag} {rev.location}</span></div></div><div className="review-action">{rev.project ? <button className="btn-project-spotlight" onClick={() => alert('Opening Student Project Workspace...')}><i className="fas fa-external-link-alt"></i> {rev.project}</button> : <span className="subject-tag">{rev.subject}</span>}</div></div>)}</div></div></section>
}
