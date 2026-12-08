import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, ArrowUpRight, Menu, X, Heart, Sparkles, MessageCircle, Gift, Palette, HandHeart, ChevronDown } from 'lucide-react';
import './style.css';
function InstaMark({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
    </svg>
  );
}
// IMPORTANT: Replace this with the owner's WhatsApp number, including country code, digits only.
const WHATSAPP_NUMBER = '91XXXXXXXXXX';
const instagram = 'https://www.instagram.com/theresinreign/';
const products = [
  { id: 1, name: 'Wealth Tree Resin Platter', category: 'Resin art', price: 3299, image: '/products/money-tree-platter.webp', tag: 'Bestseller', description: 'A symbolic tree of growth and abundance, finished with a rich green resin base and golden details.' },
  { id: 2, name: 'Festive Pooja Platter', category: 'Pooja essentials', price: 2899, image: '/products/pooja-platter.webp', tag: 'Made with love', description: 'A handcrafted festive platter with warm shimmer, floral accents and delicate embellishments.' },
  { id: 3, name: 'Pearl Crochet Thalposh', category: 'Crochet', price: 2599, image: '/products/crochet-thalposh.webp', tag: 'Handcrafted', description: 'Intricate crochet detailing with pearl accents for a beautiful table or pooja setting.' },
  { id: 4, name: 'Crochet Bandana', category: 'Crochet', price: 2599, image: '/products/crochet-vandana.webp', tag: 'Custom made', description: 'A soft, handmade crochet accessory with a delicate open-knit pattern.' },
  { id: 5, name: 'Personalised Letter Keychains', category: 'Personalised gifts', price: 2699, image: '/products/custom-letter-keychains.webp', tag: 'Personalise it', description: 'Colourful resin letter keychains with glitter and gold-tone hardware. Made to order.' },
  { id: 6, name: 'Engagement Keepsake', category: 'Keepsakes', price: 3999, image: '/products/engagement-keepsake.webp', tag: 'Made to order', description: 'A beautiful personalised keepsake to preserve the joy of a special celebration.' },
  { id: 7, name: 'Wedding Invitation Keepsake', category: 'Keepsakes', price: 4999, image: '/products/wedding-invitation.webp', tag: 'Special moments', description: 'A resin-preserved wedding invitation with real-flower details and golden flakes.' },
  { id: 8, name: 'Pressed Flower Resin Art', category: 'Resin art', price: 2799, image: '/products/floral-resin-art.webp', tag: 'One of a kind', description: 'A floral resin artwork with preserved blooms, delicate pearls and gold accents.' }
];
const money = n => '₹' + n.toLocaleString('en-IN');
function whatsapp(product) {
  const msg = `Hi Reena! I'm interested in "${product.name}" (${money(product.price)}). Please share more details and customisation options.`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}
function App() {
  const [filter, setFilter] = useState('All');
  const [mobileOpen, setMobileOpen] = useState(false);
  const categories = ['All', 'Resin art', 'Pooja essentials', 'Crochet', 'Personalised gifts', 'Keepsakes'];
  const visible = useMemo(() => filter === 'All' ? products : products.filter(p => p.category === filter), [filter]);
  const [selected, setSelected] = useState(null);
  const closeMenu = () => setMobileOpen(false);
  return <div className="site-shell">
    <div className="announcement"><Sparkles size={13} /> Made by hand, made for your moments <span>✦</span> Custom orders welcome</div>
    <header className="header">
      <a href="#home" className="brand" aria-label="The Resin Reign home"><span className="brand-mark">R<span>R</span></span><span className="brand-name">THE RESIN REIGN<small>HANDMADE WITH LOVE</small></span></a>
      <nav className={mobileOpen ? 'nav nav-open' : 'nav'}>
        <a href="#shop" onClick={closeMenu}>Shop creations</a><a href="#story" onClick={closeMenu}>Our story</a><a href="#custom" onClick={closeMenu}>Custom orders</a>
        <a className="nav-instagram" href={instagram} target="_blank" rel="noreferrer"><InstaMark size={16} /> Instagram</a>
      </nav>
      <a className="header-cta" href="#shop">Explore collection <ArrowUpRight size={16} /></a>
      <button className="menu-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen ? <X /> : <Menu />}</button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> ART THAT HOLDS A MEMORY</div>
          <h1>Little things.<br /><em>Made unforgettable.</em></h1>
          <p className="hero-text">Thoughtful handmade resin art, crochet creations and keepsakes — each piece crafted with care, just for you.</p>
          <div className="hero-actions"><a className="button button-dark" href="#shop">Discover the collection <ArrowRight size={17} /></a><a className="text-link" href="#custom">Create something personal <ArrowUpRight size={16} /></a></div>
          <div className="hero-note"><span className="mini-spark">✳</span><span>Handmade in India<br /><b>Every piece tells a story</b></span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo-main"><img src="/products/wedding-invitation.webp" alt="Handmade resin wedding invitation keepsake" /></div>
          <div className="hero-photo-small"><img src="/products/money-tree-platter.webp" alt="Green and gold resin wealth tree platter" /></div>
          <div className="hero-stamp"><span>ONE OF A KIND</span><b>✳</b><span>MADE WITH LOVE</span></div>
          <div className="hero-caption">A little piece of you,<br /><i>made to last.</i></div>
        </div>
        <div className="hero-bottom"><span>01 / HANDCRAFTED COLLECTION</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="promise-strip">
        <div><HandHeart /><span><b>Made by hand</b><small>Thoughtfully crafted</small></span></div>
        <div><Palette /><span><b>Made for you</b><small>Personalised details</small></span></div>
        <div><Gift /><span><b>Made to gift</b><small>Memories worth keeping</small></span></div>
        <div><Heart /><span><b>Made with love</b><small>A little one-of-a-kind</small></span></div>
      </section>

      <section className="shop-section section-pad" id="shop">
        <div className="section-heading">
          <div><div className="eyebrow"><span className="eyebrow-line" /> THE COLLECTION</div><h2>Handmade <em>treasures</em></h2><p>Discover something lovely, or make it uniquely yours.</p></div>
          <a className="text-link desktop-link" href={instagram} target="_blank" rel="noreferrer">See more on Instagram <ArrowUpRight size={16} /></a>
        </div>
        <div className="filters" role="group" aria-label="Filter products">{categories.map(c => <button key={c} className={filter === c ? 'filter active' : 'filter'} onClick={() => setFilter(c)}>{c}</button>)}</div>
        <div className="product-grid">
          {visible.map((p, i) => <article className="product-card" key={p.id}>
            <button className="product-image" onClick={() => setSelected(p)} aria-label={`View ${p.name}`}><img src={p.image} alt={p.name} /><span className="product-tag">{p.tag}</span><span className="quick-view">Quick view <ArrowUpRight size={14} /></span></button>
            <div className="product-info"><div><span className="product-category">{p.category}</span><h3>{p.name}</h3></div><b className="price">{money(p.price)}</b></div>
            <p className="product-desc">{p.description}</p>
            <button className="buy-button" onClick={() => whatsapp(p)}>Enquire on WhatsApp <ArrowUpRight size={16} /></button>
          </article>)}
        </div>
        <p className="price-note">Prices shown are indicative. Final pricing may vary with size, design and personalisation.</p>
      </section>

      <section className="custom-section" id="custom">
        <div className="custom-image"><img src="/products/engagement-keepsake.webp" alt="Custom resin keepsake for a special occasion" /><span className="image-note">YOUR MOMENT, PRESERVED</span></div>
        <div className="custom-copy"><div className="eyebrow"><span className="eyebrow-line" /> YOUR IDEA, OUR HANDS</div><h2>Dream it.<br /><em>We'll make it.</em></h2><p>Have a colour in mind, a special date to remember, or a gift that should feel like nobody else's? Reena loves bringing personal ideas to life.</p><ul><li><span>01</span> Share your idea and inspiration</li><li><span>02</span> Discuss colours, details and finish</li><li><span>03</span> Your handmade piece comes to life</li></ul><a className="button button-dark" href={`https://www.instagram.com/theresinreign/`} target="_blank" rel="noreferrer">Start a custom order <ArrowUpRight size={17} /></a><small className="lead-time">Please allow up to 1 week for orders; enquire at least 3 days ahead.</small></div>
      </section>

      <section className="story-section section-pad" id="story"><div className="story-flower">✳</div><div className="eyebrow"><span className="eyebrow-line" /> A LITTLE ABOUT US</div><h2>Not just handmade.<br /><em>Heartmade.</em></h2><p>At The Resin Reign, every creation begins with an idea and a little imagination. From resin art to crochet and keepsakes, each piece is made with patience, detail and love — because the things we treasure should feel personal.</p><a className="text-link" href={instagram} target="_blank" rel="noreferrer">Follow our making journey <ArrowUpRight size={16} /></a></section>

      <section className="closing-cta"><div className="closing-spark">✳</div><div className="eyebrow">A THOUGHTFUL GIFT. A PERSONAL TOUCH.</div><h2>Let's make something<br /><em>meaningful.</em></h2><a className="button button-light" href="#shop">Find your favourite <ArrowRight size={17} /></a></section>
    </main>
    <footer className="footer"><a href="#home" className="brand"><span className="brand-mark">R<span>R</span></span><span className="brand-name">THE RESIN REIGN<small>HANDMADE WITH LOVE</small></span></a><p>Small-batch creations, made with a whole lot of heart.</p><div className="footer-links"><a href="#shop">Shop</a><a href="#custom">Custom orders</a><a href={instagram} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13} /></a></div><small>© {new Date().getFullYear()} The Resin Reign. All pieces made with love.</small></footer>

    <a className="floating-whatsapp" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi Reena! I would love to know more about The Resin Reign creations.')}`} target="_blank" rel="noreferrer"><MessageCircle size={19} /><span>Chat with us</span></a>
    {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="product-modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)}><X /></button><img src={selected.image} alt={selected.name} /><div className="modal-copy"><span className="product-category">{selected.category}</span><h2>{selected.name}</h2><b className="price">{money(selected.price)}</b><p>{selected.description}</p><button className="button button-dark" onClick={() => whatsapp(selected)}>Buy / enquire on WhatsApp <ArrowUpRight size={17} /></button><small>We'll help you with availability and customisation.</small></div></div></div>}
  </div>
}
createRoot(document.getElementById('root')).render(<App />);
