import { useState } from 'react'
import { ArrowRight, ChevronDown, Heart, Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react'

const products = [
  { name: 'Ìfẹ́ Aso-Oke Set', category: 'Women · Aso-Oke', price: '₦128,000', image: 'https://images.unsplash.com/photo-1788035963116-42c2cb34fe58?auto=format&fit=crop&w=900&q=85' },
  { name: 'Olive Agbada', category: 'Men · Occasion', price: '₦186,000', image: 'https://images.unsplash.com/photo-1788035963294-a5fb9bf1aca8?auto=format&fit=crop&w=900&q=85' },
  { name: 'Adùn Ankara Dress', category: 'Women · Ready to wear', price: '₦64,500', image: 'https://images.unsplash.com/photo-1602058746409-a4adc6d68270?auto=format&fit=crop&w=900&q=85' },
  { name: 'Ayaba Gele Set', category: 'Celebration', price: '₦92,000', image: 'https://images.unsplash.com/photo-1632948056627-41482f69c38c?auto=format&fit=crop&w=900&q=85' },
]
const nav = ['New In', 'Women', 'Men', 'Aso-Oke', 'Occasion']
const ourApps: { name: string; href: string; current?: boolean }[] = [
  { name: 'FideTV', href: 'https://fidetv.online' },
  { name: 'Attendix', href: 'https://attendixv2.fidetv.online' },
  { name: 'UKADA', href: 'https://ukada.fidetv.online' },
  { name: 'SpicyCircle', href: 'https://spicycircle.fidetv.online' },
  { name: 'WhatsApp Manager', href: 'https://whatsapp.fidetv.online' },
  { name: 'Style Hub', href: 'https://fashionstore.fidetv.online', current: true },
  { name: 'Portfolio', href: 'https://fidelissibe.fidetv.online' },
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [wishlist, setWishlist] = useState<string[]>([])
  const toggleWishlist = (name: string) => setWishlist((items) => items.includes(name) ? items.filter((item) => item !== name) : [...items, name])

  return (
    <main className="min-h-screen bg-[#f8f4ed] text-stone-950">
      <div className="bg-[#253329] px-4 py-2.5 text-center text-[10px] font-medium tracking-[0.22em] text-stone-50 uppercase">Complimentary delivery on orders over ₦150,000</div>
      <header className="sticky top-0 z-40 border-b border-black/10 bg-[#f8f4ed]/95 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 md:px-10">
          <button className="p-2 lg:hidden" aria-label="Open menu" onClick={() => setMenuOpen(true)}><Menu size={21} strokeWidth={1.5} /></button>
          <a href="#" className="font-display text-2xl tracking-[0.14em]">STYLE HUB</a>
          <nav className="hidden items-center gap-8 lg:flex">
            {nav.map((item) => <a key={item} href={item === 'New In' ? '#new' : '#collections'} className="text-xs tracking-[0.12em] uppercase transition-opacity hover:opacity-50">{item}</a>)}
          </nav>
          <div className="flex items-center gap-1 md:gap-3">
            <button className="p-2" aria-label="Search" onClick={() => setSearchOpen((value) => !value)}><Search size={19} strokeWidth={1.5} /></button>
            <button className="hidden p-2 sm:block" aria-label="Account"><UserRound size={19} strokeWidth={1.5} /></button>
            <button className="relative hidden p-2 sm:block" aria-label="Wishlist"><Heart size={19} strokeWidth={1.5} />{wishlist.length > 0 && <span className="absolute top-0 right-0 grid size-4 place-items-center rounded-full bg-stone-950 text-[9px] text-white">{wishlist.length}</span>}</button>
            <button className="p-2" aria-label="Shopping bag"><ShoppingBag size={19} strokeWidth={1.5} /></button>
          </div>
        </div>
        {searchOpen && <form className="border-t border-black/10 px-5 py-4" onSubmit={(event) => event.preventDefault()}><label className="mx-auto flex max-w-2xl items-center gap-3 border-b border-stone-900 pb-2"><Search size={18} strokeWidth={1.5} /><input autoFocus className="w-full bg-transparent py-1 text-sm outline-none placeholder:text-stone-400" placeholder="Search pieces, collections and stories" /></label></form>}
      </header>

      {menuOpen && <div className="fixed inset-0 z-50 bg-stone-50 p-6 lg:hidden"><div className="flex items-center justify-between"><span className="font-display text-xl tracking-[0.14em]">STYLE HUB</span><button className="p-2" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X size={23} strokeWidth={1.4} /></button></div><nav className="mt-20 flex flex-col gap-7">{nav.map((item) => <a key={item} href="#collections" onClick={() => setMenuOpen(false)} className="font-display text-4xl">{item}</a>)}</nav></div>}

      <section className="relative min-h-[82vh] overflow-hidden bg-stone-300">
        <img src="https://images.unsplash.com/photo-1661332306744-70f9ed1a7f40?auto=format&fit=crop&w=1800&q=90" alt="Couple wearing contemporary Nigerian traditional outfits" className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/30 to-transparent" />
        <div className="relative mx-auto flex min-h-[82vh] max-w-[1440px] items-end px-5 py-16 md:items-center md:px-10">
          <div className="max-w-xl text-white"><p className="mb-5 text-[11px] font-semibold tracking-[0.25em] uppercase">Made in Nigeria · 2025</p><h1 className="font-display text-5xl leading-[0.97] tracking-tight sm:text-7xl lg:text-8xl">Rooted here.<br />Made for now.</h1><p className="mt-6 max-w-md text-sm leading-6 text-white/85">Contemporary Nigerian silhouettes shaped by heritage textiles, expressive colour and exceptional craft.</p><a href="#new" className="mt-8 inline-flex items-center gap-8 border-b border-white pb-2 text-xs font-semibold tracking-[0.16em] uppercase">Shop Nigerian styles <ArrowRight size={16} strokeWidth={1.5} /></a></div>
        </div>
      </section>

      <section className="textile-band overflow-hidden border-b border-[#9a6c42]/20">
        <div className="mx-auto flex max-w-[1440px] items-center justify-center gap-8 overflow-hidden px-5 py-5 text-[10px] font-semibold tracking-[0.22em] text-[#5c3d26] uppercase md:gap-16">
          <span>Handwoven</span><span className="text-[#b17b4a]">◆</span><span>Made in Nigeria</span><span className="text-[#b17b4a]">◆</span><span>Modern heritage</span>
        </div>
      </section>

      <section id="new" className="relative mx-auto max-w-[1440px] overflow-hidden px-5 py-20 md:px-10 md:py-28">
        <div className="absolute -top-28 -right-28 size-72 rounded-full border border-[#b17b4a]/15" />
        <div className="absolute -top-16 -right-16 size-48 rounded-full border border-[#b17b4a]/15" />
        <div className="mb-10 flex items-end justify-between"><div><p className="eyebrow">Just arrived</p><h2 className="font-display mt-3 text-4xl md:text-5xl">Modern heritage</h2></div><a href="#collections" className="hidden items-center gap-2 text-xs uppercase md:flex">View all <ArrowRight size={15} /></a></div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-4 md:gap-x-5">
          {products.map((product) => <article key={product.name} className="group"><div className="relative aspect-[3/4] overflow-hidden bg-stone-200 shadow-[0_12px_40px_-24px_rgba(55,37,21,0.5)]"><img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.025]" /><button className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-[#f8f4ed]/90 shadow-sm" aria-label={`Save ${product.name}`} onClick={() => toggleWishlist(product.name)}><Heart size={17} fill={wishlist.includes(product.name) ? 'currentColor' : 'none'} strokeWidth={1.5} /></button><button className="absolute inset-x-3 bottom-3 translate-y-16 bg-[#f8f4ed] py-3 text-[10px] font-semibold tracking-[0.16em] uppercase transition-transform group-hover:translate-y-0">Quick view</button></div><p className="mt-4 text-[10px] tracking-[0.16em] text-[#80674f] uppercase">{product.category}</p><div className="mt-1 flex items-start justify-between gap-3"><h3 className="text-sm">{product.name}</h3><p className="whitespace-nowrap text-sm">{product.price}</p></div></article>)}
        </div>
      </section>

      <section id="collections" className="grid bg-[#b78967] md:grid-cols-2"><div className="min-h-[560px] overflow-hidden"><img src="https://images.unsplash.com/photo-1783038312854-f84ae9a0cc2f?auto=format&fit=crop&w=1200&q=85" alt="Elaborate Nigerian gele and ceremonial attire" loading="lazy" className="h-full w-full object-cover transition duration-700 hover:scale-[1.02]" /></div><div className="textile-panel flex items-center px-8 py-20 md:px-16 lg:px-24"><div className="max-w-md"><p className="eyebrow text-[#56351f]">The celebration edit</p><h2 className="font-display mt-4 text-5xl leading-none md:text-6xl">Owambe,<br />reimagined</h2><p className="mt-7 text-sm leading-7 text-[#4c3528]">Statement gele, handwoven aso-oke and refined occasionwear created for entrances that become memories.</p><a href="#new" className="mt-9 inline-flex items-center gap-8 border-b border-stone-900 pb-2 text-xs font-semibold tracking-[0.16em] uppercase">Shop occasionwear <ArrowRight size={16} /></a></div></div></section>

      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <div className="mb-10 text-center">
          <p className="eyebrow text-[#7a5132]">Inside Style Hub</p>
          <h2 className="font-display mt-3 text-4xl md:text-5xl">The story in motion</h2>
        </div>
        <div className="aspect-video overflow-hidden bg-stone-900 shadow-[0_24px_70px_-32px_rgba(55,37,21,0.65)]">
          <iframe
            className="h-full w-full"
            src="https://www.youtube.com/embed/m-m2cYWTOlw?si=DpgcLCohMrgZfaI9"
            title="Style Hub fashion video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </section>

      <section className="relative mx-auto max-w-[1440px] overflow-hidden px-5 py-20 text-center md:px-10 md:py-28"><span className="font-display absolute top-5 left-1/2 -translate-x-1/2 text-[10rem] leading-none text-[#b17b4a]/8">“</span><p className="eyebrow text-[#7a5132]">Our philosophy</p><blockquote className="font-display relative mx-auto mt-6 max-w-4xl text-3xl leading-tight md:text-5xl">“Nigerian craft, told with a modern voice — made proudly, worn boldly.”</blockquote></section>

      <section className="textile-band border-y border-[#9a6c42]/20 px-5 py-20"><div className="mx-auto max-w-xl text-center"><p className="eyebrow text-[#7a5132]">Private access</p><h2 className="font-display mt-3 text-4xl">Join the Style Hub circle</h2><p className="mt-4 text-sm text-stone-600">New arrivals, private previews and stories from our atelier.</p><form className="mt-8 flex border-b border-stone-900" onSubmit={(event) => event.preventDefault()}><input type="email" required aria-label="Email address" placeholder="Your email address" className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-none" /><button className="flex items-center gap-2 text-[10px] font-semibold tracking-widest uppercase">Subscribe <ArrowRight size={15} /></button></form></div></section>

      <footer className="bg-stone-950 px-5 py-14 text-stone-200 md:px-10"><div className="mx-auto grid max-w-[1440px] gap-12 md:grid-cols-[2fr_1fr_1fr_1fr]"><div><p className="font-display text-2xl tracking-[0.14em]">STYLE HUB</p><p className="mt-4 max-w-xs text-xs leading-5 text-stone-400">Contemporary Nigerian fashion, designed in Lagos and made with intention.</p></div>{[['Client care', 'Contact', 'Delivery & returns', 'Size guide'], ['About', 'Our story', 'Craft & textiles', 'Journal'], ['Follow', 'Instagram', 'Pinterest', 'TikTok']].map(([title, ...links]) => <div key={title}><p className="mb-4 text-[10px] tracking-[0.18em] text-stone-500 uppercase">{title}</p><div className="flex flex-col gap-3">{links.map((link) => <a key={link} href="#" className="text-xs hover:text-white">{link}</a>)}</div></div>)}</div><nav aria-label="Our Apps" className="mx-auto mt-14 flex max-w-[1440px] flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/10 pt-6 text-[10px] tracking-[0.18em] text-stone-500 uppercase"><a href="https://fidetv.online/apps" className="text-stone-400 transition-colors hover:text-white">Our Apps</a>{ourApps.map((app) => <a key={app.href} href={app.href} aria-current={app.current ? 'page' : undefined} className={app.current ? 'text-white' : 'transition-colors hover:text-white'}>{app.name}</a>)}</nav><div className="mx-auto mt-8 flex max-w-[1440px] flex-col gap-3 border-t border-white/10 pt-6 text-[10px] tracking-wide text-stone-500 sm:flex-row sm:justify-between"><span>© 2025 Style Hub · Lagos, Nigeria</span><span>NGN <ChevronDown size={11} className="inline" /></span></div></footer>
    </main>
  )
}
