import { useEffect, useState, type ReactElement } from 'react'

const address = 'Punawale, Pimpri-Chinchwad, Maharashtra 411033, India'
const phone = '9860590279'
const whatsapp = 'https://wa.me/919860590279'
const mapQuery = encodeURIComponent(address)
const asset = (name: string) => `${import.meta.env.BASE_URL}${name}`
const pages = [
  ['Home', '#/'], ['About Us', '#/about'], ['Services', '#/services'],
  ['Our Fleet', '#/fleet'], ['Tour Packages', '#/tours'], ['Gallery', '#/gallery'], ['Contact', '#/contact'],
]
const services = [
  ['01', 'Local city tours', 'Explore city landmarks and local sights at your own pace.'],
  ['02', 'Outstation trips', 'Plan a weekend getaway, family visit or longer road trip.'],
  ['03', 'Airport transfers', 'Arrange a ride to or from the airport around your flight.'],
  ['04', 'Pilgrimage tours', 'Plan a temple visit or a multi-stop pilgrimage.'],
  ['05', 'Corporate travel', 'Arrange transport for meetings, events and team travel.'],
  ['06', 'Custom packages', 'Build a trip around your route, group size and schedule.'],
]
const fleet = [['Sedan', 'Up to 4 passengers', 'Comfortable city and highway travel'], ['SUV', 'Up to 6 passengers', 'More room for family and luggage'], ['Premium cars', 'Up to 4 passengers', 'A refined ride for special occasions'], ['Tempo traveller', '12+ passenger options', 'Group travel made comfortable']]
const tours = [['Shirdi', 'A peaceful pilgrimage to the home of Sai Baba.', '01'], ['Lonavala', 'Misty hills, waterfalls and winding scenic roads.', '02'], ['Mahabaleshwar', 'Valley viewpoints and a refreshing hill station escape.', '03'], ['Mumbai Darshan', 'Discover Mumbai’s waterfront and iconic landmarks.', '04'], ['Pune sightseeing', 'Explore historic forts and the cultural heart of Pune.', '05']]
const gallery = [0, 1, 2, 3, 4, 5]

function Header() {
  const [menu, setMenu] = useState(false)
  return <header className="site-header"><div className="wrap nav-wrap"><a href="#/" className="brand"><img src={asset('company-logo.png')} alt="Shivkrupa Tours And Travels" /></a><button className="menu-toggle" onClick={() => setMenu(!menu)} aria-expanded={menu}>{menu ? 'Close' : 'Menu'}</button><nav className={menu ? 'nav-links open' : 'nav-links'}>{pages.map(([label, path]) => <a key={path} href={path} onClick={() => setMenu(false)}>{label}</a>)}</nav><a className="button button-dark nav-cta" href={whatsapp}>WhatsApp us <span>↗</span></a></div></header>
}

function Footer() {
  return <footer className="site-footer"><div className="wrap footer-grid"><div><a href="#/" className="brand footer-brand"><img src={asset('company-logo.png')} alt="Shivkrupa Tours And Travels" /></a><p>Travel. Explore. Enjoy.</p></div><div><span className="footer-label">EXPLORE</span><div className="footer-links">{pages.slice(1).map(([label, path]) => <a key={path} href={path}>{label}</a>)}</div></div><div><span className="footer-label">GET IN TOUCH</span><a href={`tel:+91${phone}`}>+91 {phone}</a><p>{address}</p><a href="#/contact">Find us on the map ↗</a></div></div><div className="wrap copyright">© {new Date().getFullYear()} Shivkrupa Tours and Travels</div></footer>
}

function PageIntro({eyebrow, title, copy}:{eyebrow:string;title:string;copy:string}) {
  return <section className="page-intro"><div className="wrap"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="intro-copy">{copy}</p></div></section>
}

function Home() {
  return <><section className="hero"><img className="hero-image" src={asset('journey.png')} alt="A scenic road through the Western Ghats"/><div className="hero-shade"/><div className="wrap hero-content"><p className="eyebrow">SHIVKRUPA TOURS AND TRAVELS</p><h1>Your journey,<br/><em>our responsibility.</em></h1><p className="hero-copy">Comfortable rides. Memorable journeys.<br/>Your next Maharashtra escape starts here.</p><div className="hero-actions"><a className="button button-orange" href="#/contact">Plan your trip <span>↗</span></a><a className="text-link" href="#/tours">Explore destinations <span>→</span></a></div></div><div className="hero-caption">PUNAWALE · PIMPRI-CHINCHWAD</div></section><section className="home-strip"><div className="wrap strip-grid">{[['01','Thoughtful service'],['02','Professional drivers'],['03','Comfortable vehicles'],['04','Journeys made easy']].map(x=><div key={x[0]}><span>{x[0]}</span><p>{x[1]}</p></div>)}</div></section><section className="wrap section home-welcome"><div><p className="eyebrow">A BETTER WAY TO TRAVEL</p><h2>Good journeys<br/>begin with good people.</h2></div><div><p>From a quick airport transfer to a weekend in the hills, we make getting there feel as good as being there.</p><a className="under-link" href="#/about">Get to know us <span>↗</span></a></div></section><section className="home-tours"><div className="wrap tour-callout"><div><p className="eyebrow">MAHARASHTRA IS CALLING</p><h2>Where will the road take you?</h2></div><a className="button button-orange" href="#/tours">See our tour packages <span>↗</span></a></div></section></>
}

function About() {
  return <><PageIntro eyebrow="OUR STORY" title="Travel with confidence." copy="The people behind the wheel matter just as much as the road ahead."/><section className="wrap section prose-grid"><div><p className="eyebrow">THE SHIVKRUPA WAY</p><h2>We take care of the journey, so you can enjoy it.</h2></div><div className="prose"><p>Shivkrupa Tours and Travels helps people travel comfortably across Pune and Maharashtra. Whether it’s a city ride, a family outing or an outstation trip, we focus on a smooth experience from pickup to drop-off.</p><p>Our approach is simple: listen to what you need, help you plan the ride, and make every kilometre feel considered.</p><a className="under-link" href="#/contact">Let’s plan a ride <span>↗</span></a></div></section><section className="soft-section"><div className="wrap value-grid">{[['01','Safety first','Your comfort and peace of mind guide every trip.'],['02','People first','Courteous, professional service at every step.'],['03','On your time','Clear planning helps your day run smoothly.']].map(x=><article key={x[0]}><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></article>)}</div></section></>
}

function Services() {
  return <><PageIntro eyebrow="WHAT WE DO" title="A ride for every occasion." copy="Tell us where you need to go. We’ll help make the ride part easy."/><section className="wrap section"><div className="editorial-grid">{services.map(([num,title,copy])=><article className="editorial-card" key={num}><span className="number">{num}</span><div><h2>{title}</h2><p>{copy}</p><a className="under-link" href="#/contact">Enquire about this <span>↗</span></a></div></article>)}</div></section><section className="dark-callout"><div className="wrap callout-row"><div><p className="eyebrow">HAVE A ROUTE IN MIND?</p><h2>Let’s get you there.</h2></div><a className="button button-orange" href={`tel:+91${phone}`}>Call +91 {phone} <span>↗</span></a></div></section></>
}

function Fleet() {
  return <><PageIntro eyebrow="OUR FLEET" title="The right ride for your trip." copy="Choose a vehicle to suit your route, group and plans. Availability and seating can be confirmed when booking."/><section className="wrap section"><div className="fleet-grid">{fleet.map(([name,seats,copy],i)=><article className="fleet-card" key={name}><div className={`fleet-art fleet-art-${i+1}`}><img className="fleet-photo" src={asset('travel.png')} alt={`${name} travel vehicle`} style={{left:`-${i%3*100}%`,top:`-${Math.floor(i/3)*100}%`}}/><span>SHIVKRUPA · TRAVELS</span><span className="fleet-count">0{i+1}</span></div><div className="fleet-info"><div><h2>{name}</h2><p>{seats}</p></div><p>{copy}</p><a className="under-link" href="#/contact">Ask about this ride <span>↗</span></a></div></article>)}</div></section></>
}

function Tours() {
  const destinationTiles=[4,5,6,7,8]
  return <><PageIntro eyebrow="TOUR PACKAGES" title="Take the scenic route." copy="A little inspiration for your next Maharashtra getaway. Ask us to help plan your itinerary."/><section className="wrap section"><div className="destination-grid">{tours.map(([name,copy,num],i)=><a className={`destination destination-${i+1}`} href="#/contact" key={name} style={{backgroundImage:`linear-gradient(0deg,rgba(8,22,40,.88),rgba(8,22,40,.08)),url(${asset('travel.png')})`,backgroundSize:'auto,300% 300%',backgroundPosition:`center,${(destinationTiles[i]%3)*50}% ${Math.floor(destinationTiles[i]/3)*50}%`}}><span className="destination-number">{num} / DESTINATION</span><div><h2>{name}</h2><p>{copy}</p><span className="destination-link">Plan this trip ↗</span></div></a>)}</div></section></>
}

function Gallery() {
  return <><PageIntro eyebrow="THE JOURNEY" title="A glimpse of the road ahead." copy="A few scenes to get you in the travel mood. The actual experience is yours to make."/><section className="wrap section"><div className="gallery-grid">{gallery.map((tile,i)=><figure className={`gallery-item gallery-item-${i+1}`} key={i} style={{backgroundImage:`url(${asset('travel.png')})`,backgroundSize:'300% 300%',backgroundPosition:`${(tile%3)*50}% ${Math.floor(tile/3)*50}%`}} role="img" aria-label={i%2 ? 'Scenic travel view' : 'A comfortable road journey'}><figcaption>{['The open road','Take the long way','A change of scenery','Find your viewpoint','Travel together','Make it memorable'][i]}</figcaption></figure>)}</div><p className="gallery-note">Images are illustrative. Confirm vehicle and trip details when enquiring.</p></section></>
}

function Contact() {
  const [sent,setSent]=useState(false)
  return <><PageIntro eyebrow="GET IN TOUCH" title="Let’s plan your next ride." copy="Share a few details about your trip and we’ll help you figure out the next step."/><section className="wrap section contact-grid"><div className="contact-details"><p className="eyebrow">WE’RE HERE TO HELP</p><h2>Start with a hello.</h2><div className="contact-item"><span>CALL</span><a href={`tel:+91${phone}`}>+91 {phone}</a></div><div className="contact-item"><span>VISIT</span><p>{address}</p></div><a className="button button-dark" href={whatsapp}>Chat on WhatsApp <span>↗</span></a><div className="map-frame"><iframe title="Google Map showing Shivkrupa Tours and Travels in Punawale" src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade"/><a className="map-link" href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noreferrer">Open in Google Maps ↗</a></div></div><form className="enquiry-form" onSubmit={e=>{e.preventDefault();const form=new FormData(e.currentTarget);const msg=`Hello, my name is ${form.get('name')}. My phone is ${form.get('phone')}. Trip details: ${form.get('details')}`;window.open(`${whatsapp}?text=${encodeURIComponent(msg)}`,'_blank','noopener,noreferrer');setSent(true)}}><p className="eyebrow">TRIP ENQUIRY</p><h2>Where would you like to go?</h2><label>Your name<input name="name" autoComplete="name" required placeholder="e.g. Priya Shah"/></label><label>Phone number<input name="phone" type="tel" autoComplete="tel" required placeholder="Your contact number"/></label><label>Tell us about your trip<textarea name="details" rows={5} required placeholder="Destination, date, number of travellers…"/></label><button className="button button-orange" type="submit">Continue on WhatsApp <span>↗</span></button>{sent&&<p className="form-note" role="status">Your enquiry is ready to send in WhatsApp.</p>}</form></section></>
}

const routeMap:Record<string,()=>ReactElement>={'/':Home,'/about':About,'/services':Services,'/fleet':Fleet,'/tours':Tours,'/gallery':Gallery,'/contact':Contact}
export default function App() {
  const [path,setPath]=useState(window.location.hash.slice(1)||'/')
  useEffect(()=>{const update=()=>setPath(window.location.hash.slice(1)||'/');window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update)},[])
  const Page=routeMap[path]||Home
  return <><Header/><main><Page/></main><Footer/><a href={whatsapp} className="whatsapp-float" aria-label="Chat with Shivkrupa on WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.012 0C7.17 0 0 7.163 0 16c0 2.825.737 5.48 2.027 7.787L0 32l8.44-1.999A15.96 15.96 0 0 0 16.012 32C24.849 32 32 24.837 32 16S24.849 0 16.012 0zm0 29.313c-2.493 0-4.835-.677-6.849-1.856l-.49-.288-5.01 1.187 1.228-4.883-.32-.502A13.264 13.264 0 0 1 2.75 16c0-7.31 5.95-13.25 13.262-13.25 7.31 0 13.238 5.94 13.238 13.25 0 7.31-5.928 13.313-13.238 13.313z"/><path d="M23.285 19.787c-.398-.199-2.36-1.165-2.725-1.296-.365-.132-.631-.199-.896.198-.266.397-1.03 1.296-1.262 1.561-.232.266-.465.298-.863.1-.398-.199-1.68-.619-3.2-1.974-1.183-1.055-1.98-2.357-2.212-2.754-.232-.398-.025-.613.175-.811.179-.178.398-.464.598-.696.199-.232.265-.398.398-.663.133-.266.066-.498-.033-.697-.1-.199-.896-2.158-1.228-2.953-.324-.776-.654-.671-.896-.683l-.763-.013c-.266 0-.697.1-1.062.498-.365.398-1.394 1.362-1.394 3.321 0 1.959 1.427 3.852 1.627 4.118.199.265 2.808 4.288 6.805 6.013.951.41 1.693.655 2.27.838.955.304 1.824.261 2.511.158.766-.114 2.36-.965 2.692-1.893.332-.928.332-1.723.232-1.893-.1-.166-.365-.265-.763-.464z"/></svg></a></>
}
