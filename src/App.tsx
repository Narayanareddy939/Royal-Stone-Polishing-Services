import { useEffect, useState } from 'react'
import {
  ArrowRight, Instagram, MapPin, Menu, Phone, Star, X,
  ChevronLeft, ChevronRight, Sparkles, ShieldCheck, Building2,
  House, Ruler, Clock3
} from 'lucide-react'

const WHATSAPP_NUMBER = '919701764928'
const phoneDisplay = '97017 64928'

function openWhatsApp(serviceName = 'Marble polishing service') {
  const message = `Hello Ravinder Marble Polishing Services,\n\nI am interested in ${serviceName}.\n\nPlease share the details and estimated pricing.\n\nMy location:\n\nThank you.`
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
}

const services = [
  { title: 'Marble Polishing', text: 'Restore natural gloss, smoothness and refined character.', image: '/images/white-marble.jpg' },
  { title: 'Italian Marble', text: 'Careful restoration suited to delicate, premium marble surfaces.', image: '/images/italian-marble.jpg' },
  { title: 'Kota Stone', text: 'Deep cleaning and finishing for durable Kota stone flooring.', image: '/images/kota-stone.jpg' },
  { title: 'Granite Polishing', text: 'Bring back the rich finish of granite floors and countertops.', image: '/images/granite-floor.jpg' },
  { title: 'Floor Restoration', text: 'Grinding and repair-focused service for worn and scratched floors.', image: '/images/hero-marble.jpg' },
  { title: 'Deep Floor Cleaning', text: 'Detailed cleaning for residential and commercial floor spaces.', image: '/images/white-marble.jpg' },
]

const gallery = [
  { title: 'Italian marble finish', category: 'Italian Marble', image: '/images/italian-marble.jpg' },
  { title: 'Natural stone surface', category: 'Indian Marble', image: '/images/white-marble.jpg' },
  { title: 'Kota stone restoration', category: 'Kota Stone', image: '/images/kota-stone.jpg' },
  { title: 'Granite floor finish', category: 'Granite', image: '/images/granite-floor.jpg' },
  { title: 'Restored marble surface', category: 'Restoration', image: '/images/hero-marble.jpg' },
]

const areas = [
  'Banjara Hills', 'Alwal', 'Chanda Nagar', 'Bolarum', 'Gachibowli', 'Kondapur',
  'Lingampally', 'Miyapur', 'Pragathi Nagar', 'Tarnaka', 'Hitech City', 'Kompally',
  'Kukatpally', 'Medchal', 'Nacharam', 'Shamirpet', 'Uppal', 'Manikonda',
  'Jubilee Hills', 'Panjagutta', 'Suncity', 'Kokapet', 'Nanakramguda', 'Narsingi', 'LB Nagar', 'Attapur'
]

const reviews = [
  { text: 'Very good response and good work and people are dedicated.' },
  { text: 'Excellent work I feel very happy, Good service Good Quality, Highly Recommend.' },
  { text: 'It was a wonderful experience when we opted for home polishing service.' },
]

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a className={`logo ${light ? 'logo-light' : ''}`} href="#home" aria-label="Ravinder Marble Polishing home">
      <span className="logo-mark">RM</span>
      <span className="logo-copy"><strong>RAVINDER</strong><small>MARBLE POLISHING</small></span>
    </a>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [galleryFilter, setGalleryFilter] = useState('All')
  const [lightbox, setLightbox] = useState<(typeof gallery)[number] | null>(null)
  const [divider, setDivider] = useState(52)
  const [dragging, setDragging] = useState(false)

  useEffect(() => {
    document.body.style.overflow = menuOpen || lightbox ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen, lightbox])

  const updateDivider = (clientX: number, target: HTMLElement) => {
    const rect = target.getBoundingClientRect()
    setDivider(Math.max(8, Math.min(92, ((clientX - rect.left) / rect.width) * 100)))
  }

  const visibleGallery = galleryFilter === 'All' ? gallery : gallery.filter(item => item.category === galleryFilter)

  return (
    <>
      <header className="navbar">
        <div className="nav-inner">
          <Logo />
          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#work">Our Work</a>
            <a href="#reviews">Reviews</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <button className="nav-cta" onClick={() => openWhatsApp('General inquiry')}>
            <Phone size={16} /> WhatsApp
          </button>
          <button className="menu-button" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu /></button>
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        <div className="mobile-menu-head"><Logo light /><button onClick={() => setMenuOpen(false)} aria-label="Close menu"><X /></button></div>
        <nav>
          {['Home', 'Services', 'Our Work', 'Reviews', 'About', 'Contact'].map((item) => (
            <a key={item} href={`#${item === 'Home' ? 'home' : item === 'Our Work' ? 'work' : item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}<ArrowRight size={18} /></a>
          ))}
        </nav>
      </div>

      <main>
        <section className="hero" id="home">
          <img className="hero-image" src="/images/hero-marble.jpg" alt="Polished marble floor in a premium interior" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <p className="eyebrow light"><span /> Premium floor restoration</p>
            <h1>Bring Back the<br /><em>Beauty</em> of Your Marble.</h1>
            <p className="hero-description">Professional marble polishing, restoration and deep cleaning services that make your floors shine like new.</p>
            <div className="hero-actions">
              <a className="button button-gold" href="#services">Explore our services <ArrowRight size={18} /></a>
              <button className="button button-outline" onClick={() => openWhatsApp('Free estimate')}>Get a free estimate</button>
            </div>
          </div>
          <a className="hero-scroll" href="#trust"><span>Discover</span><i /></a>
        </section>

        <section className="trust" id="trust">
          <div className="trust-grid">
            <div className="trust-item"><strong>4.9<span>/5</span></strong><p><Star size={15} fill="currentColor" /> Google Rating</p></div>
            <div className="trust-item"><strong>164</strong><p>Google Reviews</p></div>
            <div className="trust-item"><strong><Building2 size={27} /></strong><p>Residential &amp; Commercial</p></div>
            <div className="trust-item"><strong><House size={27} /></strong><p>Free Estimation</p></div>
          </div>
        </section>

        <section className="comparison-section" id="work">
          <div className="section-heading">
            <p className="eyebrow"><span /> Our craft</p>
            <h2>The difference is <em>visible.</em></h2>
          </div>
          <div className="comparison"
            onMouseMove={(e) => dragging && updateDivider(e.clientX, e.currentTarget)}
            onMouseUp={() => setDragging(false)}
            onMouseLeave={() => setDragging(false)}
            onTouchMove={(e) => updateDivider(e.touches[0].clientX, e.currentTarget)}
          >
            <img src="/images/italian-marble.jpg" alt="Restored polished marble flooring" />
            <div className="comparison-before" style={{ width: `${divider}%` }}>
              <img src="/images/white-marble.jpg" alt="Marble flooring before polishing" />
            </div>
            <span className="comparison-label before">Before</span>
            <span className="comparison-label after">After</span>
            <button
              className="comparison-divider"
              style={{ left: `${divider}%` }}
              onMouseDown={() => setDragging(true)}
              onClick={(e) => updateDivider(e.clientX, e.currentTarget.parentElement!)}
              aria-label="Drag to compare before and after"
            ><span><ChevronLeft size={14} /><ChevronRight size={14} /></span></button>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="section-heading centered">
            <p className="eyebrow"><span /> What we do <span /></p>
            <h2>Care for every <em>surface.</em></h2>
          </div>
          <div className="service-grid">
            {services.map((service, index) => (
              <article className="service-card" key={service.title}>
                <div className="service-image"><img src={service.image} alt={service.title} loading="lazy" /><span>0{index + 1}</span></div>
                <div className="service-copy">
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <button onClick={() => openWhatsApp(service.title)}>Inquire <ArrowRight size={16} /></button>
                </div>
              </article>
            ))}
          </div>
          <button className="text-link" onClick={() => openWhatsApp('All marble and cleaning services')}>View all 25+ services <ArrowRight size={16} /></button>
        </section>

        <section className="about-section" id="about">
          <div className="about-image"><img src="/images/granite-floor.jpg" alt="Premium polished stone flooring" loading="lazy" /><span className="about-seal"><Sparkles size={20} /><small>Surface care<br />in detail</small></span></div>
          <div className="about-copy">
            <p className="eyebrow"><span /> Why choose us</p>
            <h2>Precision work.<br /><em>Beautiful results.</em></h2>
            <p>Every surface deserves thoughtful treatment. We combine professional techniques with quality-focused workmanship to restore the natural character of stone floors and surfaces.</p>
            <div className="benefit-grid">
              <div><ShieldCheck /><span><strong>Professional techniques</strong><small>Careful, considered restoration</small></span></div>
              <div><Building2 /><span><strong>Residential & commercial</strong><small>Homes, offices and larger spaces</small></span></div>
              <div><Sparkles /><span><strong>Multiple stone types</strong><small>Marble, granite and Kota stone</small></span></div>
              <div><Ruler /><span><strong>Free estimation</strong><small>Clear guidance before work begins</small></span></div>
            </div>
          </div>
        </section>

        <section className="gallery-section">
          <div className="gallery-head">
            <div className="section-heading"><p className="eyebrow"><span /> Selected work</p><h2>Recent <em>surfaces.</em></h2></div>
            <div className="gallery-filters">
              {['All', 'Italian Marble', 'Indian Marble', 'Kota Stone', 'Granite', 'Restoration', 'Cleaning'].map(filter => (
                <button key={filter} className={galleryFilter === filter ? 'active' : ''} onClick={() => setGalleryFilter(filter)}>{filter}</button>
              ))}
            </div>
          </div>
          <div className="gallery-grid">
            {visibleGallery.map((item, index) => (
              <button className={`gallery-item item-${index}`} key={item.title} onClick={() => setLightbox(item)}>
                <img src={item.image} alt={item.title} loading="lazy" />
                <span><small>{item.category}</small><strong>{item.title}</strong></span>
              </button>
            ))}
          </div>
        </section>

        {lightbox && (
          <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setLightbox(null)}>
            <button aria-label="Close image" onClick={() => setLightbox(null)}><X /></button>
            <img src={lightbox.image} alt={lightbox.title} onClick={(e) => e.stopPropagation()} />
          </div>
        )}

        <section className="reviews-section" id="reviews">
          <div className="reviews-heading">
            <p className="eyebrow light"><span /> Customer words</p>
            <h2>Trusted by homes<br /><em>across Hyderabad.</em></h2>
            <div className="rating-summary"><strong>4.9</strong><div><span>{[1,2,3,4,5].map(n => <Star key={n} size={17} fill="currentColor" />)}</span><small>164 Google Reviews</small></div></div>
          </div>
          <div className="review-track">
            {[...reviews, ...reviews].map((review, index) => (
              <article className="review-card" key={index}>
                <div className="stars">{[1,2,3,4,5].map(n => <Star key={n} size={14} fill="currentColor" />)}</div>
                <p>“{review.text}”</p>
                <small>Google customer</small>
              </article>
            ))}
          </div>
          <button className="review-button" onClick={() => openWhatsApp('Write a review')}>Write a review <ArrowRight size={16} /></button>
        </section>

        <section className="areas-section">
          <div className="areas-copy">
            <p className="eyebrow"><span /> Service areas</p>
            <h2>Serving <em>Hyderabad.</em></h2>
            <p>For marble polishing and floor restoration across Hyderabad and nearby neighborhoods.</p>
            <a className="directions" href="https://www.google.com/maps/search/?api=1&query=H.NO%208-1%2C%2068/A/238%2C%20Vinayak%20Nagar%20Colony%2C%20Shaikpet%2C%20Hyderabad%20500104" target="_blank" rel="noreferrer"><MapPin size={17} /> Get directions</a>
          </div>
          <div className="area-list">
            {areas.map(area => <span key={area}>{area}</span>)}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-copy">
            <p className="eyebrow light"><span /> Contact us</p>
            <h2>Let’s make your floors <em>shine again.</em></h2>
            <div className="contact-details">
              <a href="tel:+919701764928"><Phone /> <span><small>Call us</small><strong>+91 97017 64928</strong></span></a>
              <a href="https://www.instagram.com/ravinder_9603021757_call_hyd/" target="_blank" rel="noreferrer"><Instagram /> <span><small>Follow us</small><strong>@ravinder_9603021757</strong></span></a>
              <div><MapPin /> <span><small>Visit us</small><strong>Shaikpet, Hyderabad 500104</strong></span></div>
            </div>
          </div>
          <InquiryForm />
        </section>
      </main>

      <footer>
        <Logo light />
        <p>Professional floor refinishing service in Hyderabad.</p>
        <a href="https://www.instagram.com/ravinder_9603021757_call_hyd/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
      </footer>
      <button className="floating-whatsapp" onClick={() => openWhatsApp('General inquiry')} aria-label="Open WhatsApp inquiry">
        <Phone fill="currentColor" />
        <span>WhatsApp inquiry</span>
      </button>
    </>
  )
}

function InquiryForm() {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const phone = String(data.get('phone') || '').trim()
    const service = String(data.get('service') || '').trim()
    const location = String(data.get('location') || '').trim()
    const area = String(data.get('area') || '').trim()
    const message = String(data.get('message') || '').trim()
    if (!name || !phone || !service) {
      form.reportValidity()
      return
    }
    const text = `Hello Ravinder Marble Polishing Services,\n\nI would like to request an estimate.\n\nName: ${name}\nPhone: ${phone}\nService: ${service}\nLocation: ${location || 'Not provided'}\nApproximate floor area: ${area || 'Not provided'}\n\nMessage:\n${message || 'No additional message'}`
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      <div className="form-row"><label>Name *<input name="name" required placeholder="Your name" /></label><label>Phone number *<input name="phone" required type="tel" placeholder="+91" /></label></div>
      <label>Service required *<select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{services.map(s => <option key={s.title}>{s.title}</option>)}</select></label>
      <div className="form-row"><label>Location<input name="location" placeholder="Your area in Hyderabad" /></label><label>Approximate floor area<input name="area" placeholder="e.g. 800 sq ft" /></label></div>
      <label>Message<textarea name="message" rows={3} placeholder="Tell us about your flooring" /></label>
      <button className="button button-gold" type="submit">Send via WhatsApp <ArrowRight size={18} /></button>
    </form>
  )
}

export default App
