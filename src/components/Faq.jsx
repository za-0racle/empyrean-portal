import { faqItems } from '../config/publicContent.js'
export default function Faq({ heading = 'Frequently asked questions' }) {
 return <section className="public-section"><div className="container"><h2>{heading}</h2>{faqItems.map(item => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></section>
}
