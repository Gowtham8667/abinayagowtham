import React, { useEffect, useMemo, useState } from 'react';
import cartoonCouple from './images/abinaya-gowtham-cartoon.png';

// EDIT YOUR WEDDING DETAILS HERE
const wedding = {
  bride: 'Abinaya',
  groom: 'Gowtham',
  brideParents: 'Mr. & Mrs. [Bride Parents’ Names]',
  groomParents: 'Mr. & Mrs. [Groom Parents’ Names]',
  date: '2027-01-20T08:00:00+05:30', // YYYY-MM-DDTHH:mm:ss+05:30
  dateLabel: '20 January 2027 · Wednesday',
  timeLabel: '8:00 AM – 12:00 AM',
  venue: 'VKS Mahal',
  address: 'Erode, Tamil Nadu, India',
  mapUrl: 'https://maps.app.goo.gl/Kofv5SQnzw1n7cR29',
  inviteLine: 'With the blessings of our families, we invite you to celebrate the beginning of our forever.',
  closingLine: 'Your presence and blessings will make our celebration truly special.',
  // Replace these URLs with your own photographs. You can also put local files in public/images/.
  bridePhoto: 'https://images.unsplash.com/photo-1595959183082-7b570b7e08e7?auto=format&fit=crop&w=900&q=85',
  groomPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85',
  couplePhoto: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=90',
  gallery: [
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85',
    'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1000&q=85',
    'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1000&q=85',
    'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?auto=format&fit=crop&w=1000&q=85',
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85',
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85'
  ]
};

const navItems = [ ['Home','home'], ['Couple','couple'], ['Countdown','countdown'], ['Invitation','invitation'], ['Gallery','gallery'], ['Location','location'] ];

function Ornament({ className = '' }) { return <span aria-hidden="true" className={`ornament ${className}`}>✺</span>; }
function SectionHeading({ eyebrow, children }) { return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{children}</h2><div className="heading-rule"><i /> ✧ <i /></div></div>; }

function App() {
  const [entered, setEntered] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [lightbox, setLightbox] = useState(null);
  const [musicOn, setMusicOn] = useState(false);
  const [remaining, setRemaining] = useState({ days: '000', hours: '00', minutes: '00', seconds: '00' });

  useEffect(() => {
    const target = new Date(wedding.date).getTime();
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);
      setRemaining({ days: String(days).padStart(3,'0'), hours: String(hours).padStart(2,'0'), minutes: String(minutes).padStart(2,'0'), seconds: String(seconds).padStart(2,'0') });
    };
    tick(); const timer = setInterval(tick, 1000); return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { setActive(entry.target.id); entry.target.classList.add('visible'); }
    }), { threshold: 0.35 });
    document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [entered]);

  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') setLightbox(null); if (e.key === 'ArrowRight' && lightbox !== null) setLightbox((lightbox + 1) % wedding.gallery.length); if (e.key === 'ArrowLeft' && lightbox !== null) setLightbox((lightbox - 1 + wedding.gallery.length) % wedding.gallery.length); };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const mapUrl = wedding.mapUrl;
  const scrollTo = id => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false); };

  return <>
    {!entered && <div className="intro-screen">
      <div className="intro-frame"><Ornament className="intro-flower top-left"/><Ornament className="intro-flower top-right"/><Ornament className="intro-flower bottom-left"/><Ornament className="intro-flower bottom-right"/>
        <div className="intro-temple">❧</div><p className="eyebrow">A CELEBRATION OF LOVE</p><p className="intro-small">Together with our families</p>
        <h1>{wedding.bride}<span>&</span>{wedding.groom}</h1><div className="intro-divider">✦ ❧ ✦</div><p className="intro-date">{wedding.dateLabel}</p>
        <button className="gold-button" onClick={() => { setEntered(true); setTimeout(() => scrollTo('home'), 80); }}>Open Invitation <span>↗</span></button>
        <p className="intro-foot">YOU ARE CORDIALLY INVITED</p>
      </div><div className="intro-side-note">A NEW CHAPTER BEGINS · {wedding.dateLabel.toUpperCase()}</div>
    </div>}

    <header className="site-header">
      <button className="brand" onClick={() => scrollTo('home')} aria-label="Go to home"><span className="brand-mark">A<span>✦</span> G</span><small>THE WEDDING CELEBRATION</small></button>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? '✕' : '☰'}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'}>{navItems.map(([label,id]) => <button key={id} className={active===id?'active':''} onClick={() => scrollTo(id)}>{label}</button>)}</nav>
      <button className="music-toggle" onClick={() => setMusicOn(!musicOn)} title="Music control"><span>{musicOn?'Ⅱ':'♫'}</span> {musicOn?'Music on':'Music off'}</button>
    </header>

    <main>
      <section id="home" className="hero section-reveal">
        <div className="hero-image" style={{backgroundImage:`linear-gradient(90deg,rgba(36,8,15,.78),rgba(36,8,15,.18)),url(${wedding.couplePhoto})`}} />
        <div className="hero-content"><p className="eyebrow light">TWO HEARTS · ONE BEAUTIFUL JOURNEY</p><h1>{wedding.bride}<em>&</em>{wedding.groom}</h1><p className="hero-sub">Together with our families, we invite you to celebrate our wedding</p><div className="hero-date"><span />{wedding.dateLabel}<span /></div><button className="outline-button" onClick={() => scrollTo('invitation')}>Explore the invitation <b>↓</b></button></div>
        <div className="hero-vertical">A DAY TO REMEMBER · A LOVE TO CELEBRATE</div><Ornament className="hero-ornament" />
      </section>

      <section id="couple" className="couple section-reveal paper-section">
        <SectionHeading eyebrow="THE PEOPLE BEHIND THE PROMISE">Meet the Couple</SectionHeading>
        <p className="section-intro">Some stories are written in the stars. Ours begins with two hearts finding their way home.</p>
        <div className="cartoon-couple"><img src={cartoonCouple} alt="Illustrated bride Abinaya and groom Gowtham in traditional South Indian wedding attire"/><p>Abinaya <span>&</span> Gowtham</p></div>
        <div className="couple-grid">
          <article className="person-card"><div className="portrait-wrap"><img src={wedding.bridePhoto} alt="Bride portrait"/><span className="portrait-number">01</span></div><p className="person-role">THE BRIDE</p><h3>{wedding.bride}</h3><p className="person-desc">A heart full of dreams, a smile that lights up every room.</p></article>
          <div className="couple-heart">&</div>
          <article className="person-card"><div className="portrait-wrap"><img src={wedding.groomPhoto} alt="Groom portrait"/><span className="portrait-number">02</span></div><p className="person-role">THE GROOM</p><h3>{wedding.groom}</h3><p className="person-desc">A soul who found his favourite place in another's smile.</p></article>
        </div>
        <div className="family-line"><span>{wedding.brideParents}</span><i>✧</i><span>{wedding.groomParents}</span></div>
      </section>

      <section id="countdown" className="countdown-section section-reveal">
        <div className="countdown-bg"/><Ornament className="count-ornament left"/><Ornament className="count-ornament right"/>
        <p className="eyebrow light">THE MOMENT WE HAVE BEEN WAITING FOR</p><h2>Counting Down to Forever</h2><p className="count-date">{wedding.dateLabel} <span>·</span> {wedding.timeLabel}</p>
        <div className="timer-grid">{Object.entries(remaining).map(([unit,value])=><div className="timer-unit" key={unit}><strong>{value}</strong><span>{unit}</span></div>)}</div>
        <p className="count-note">A beautiful beginning is just around the corner.</p>
      </section>

      <section id="invitation" className="invitation-section paper-section section-reveal">
        <SectionHeading eyebrow="WITH THE BLESSINGS OF OUR FAMILIES">The Wedding Invitation</SectionHeading>
        <div className="invitation-card"><div className="card-inner"><div className="card-top-motif">❧ ✦ ❧</div><p className="card-kicker">॥ ஸ்ரீ கணபதியே துணை ॥</p><p className="card-small">Together with the blessings of our beloved families</p><p className="card-invite">{wedding.inviteLine}</p><div className="card-names"><span>{wedding.bride}</span><i>&</i><span>{wedding.groom}</span></div><div className="card-divider">✧ ━━━━━ ✧</div><p className="card-small">CORDIALLY INVITE YOU TO JOIN US</p><p className="card-event">ON THE JOYOUS OCCASION OF THEIR WEDDING</p><p className="card-date">{wedding.dateLabel}</p><p className="card-time">{wedding.timeLabel}</p><div className="card-venue"><span>THE VENUE</span><strong>{wedding.venue}</strong><small>{wedding.address}</small></div><div className="card-bottom-motif">❧ ✦ ❧</div></div></div>
        <p className="invitation-caption">Your gracious presence will be our greatest gift.</p>
      </section>

      <section id="gallery" className="gallery-section section-reveal">
        <SectionHeading eyebrow="LITTLE MOMENTS · FOREVER MEMORIES">Our Gallery</SectionHeading><p className="section-intro">A glimpse into the moments that make our story special.</p>
        <div className="gallery-grid">{wedding.gallery.map((src,i)=><button className={`gallery-item gallery-item-${i+1}`} key={src} onClick={() => setLightbox(i)} aria-label={`Open wedding photo ${i+1}`}><img src={src} alt={`Wedding memory ${i+1}`} loading="lazy"/><span>✧</span></button>)}</div>
      </section>

      <section id="location" className="location-section paper-section section-reveal">
        <SectionHeading eyebrow="WE WOULD LOVE TO SEE YOU">The Celebration</SectionHeading>
        <div className="location-layout"><div className="location-art"><div className="temple-line">⌂</div><div className="location-seal">✦<br/>SAVE<br/>THE<br/>DATE<br/>✦</div></div><div className="location-details"><p className="eyebrow">THE WEDDING VENUE</p><h3>{wedding.venue}</h3><p className="location-address">{wedding.address}</p><div className="location-meta"><div><span>DATE</span><strong>{wedding.dateLabel}</strong></div><div><span>TIME</span><strong>{wedding.timeLabel}</strong></div></div><a className="gold-button link-button" href={mapUrl} target="_blank" rel="noreferrer">Get Directions <span>↗</span></a></div></div>
      </section>

      <section className="closing-section section-reveal"><div className="closing-frame"><Ornament className="closing-ornament"/><p className="eyebrow light">WITH LOVE & GRATITUDE</p><h2>We Can't Wait<br/><em>to Celebrate With You</em></h2><p>{wedding.closingLine}</p><div className="closing-names">{wedding.bride} <i>&</i> {wedding.groom}</div><div className="closing-date">{wedding.dateLabel}</div><button className="text-button" onClick={() => scrollTo('home')}>Back to the beginning ↑</button></div></section>
    </main>

    <footer><span>MADE WITH LOVE</span><b>✦</b><span>{wedding.bride} & {wedding.groom}</span><b>✦</b><span>{wedding.dateLabel}</span></footer>

    {lightbox !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo gallery" onClick={() => setLightbox(null)}><button className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Close">×</button><button className="lightbox-arrow prev" onClick={e=>{e.stopPropagation();setLightbox((lightbox-1+wedding.gallery.length)%wedding.gallery.length)}} aria-label="Previous photo">‹</button><img src={wedding.gallery[lightbox]} alt={`Wedding memory ${lightbox+1}`} onClick={e=>e.stopPropagation()}/><button className="lightbox-arrow next" onClick={e=>{e.stopPropagation();setLightbox((lightbox+1)%wedding.gallery.length)}} aria-label="Next photo">›</button><p>{String(lightbox+1).padStart(2,'0')} / {String(wedding.gallery.length).padStart(2,'0')}</p></div>}
    {musicOn && <div className="music-hint" role="status">Add your music file in the project to enable background audio. <button onClick={()=>setMusicOn(false)}>Dismiss</button></div>}
  </>;
}

export default App;
