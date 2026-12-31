import { useEffect, useRef, useState } from 'react'
import { compressToEncodedURIComponent, decompressFromEncodedURIComponent } from 'lz-string'
import CardArtwork from './Card.jsx'
import Opening from './Opening.jsx'
import { cards, categories, presets } from './data.js'
import './App.css'

const encodeCard = (payload) => 'z' + compressToEncodedURIComponent(JSON.stringify(payload))
const decodeCard = (raw) => {
  try {
    if (raw.startsWith('z')) return JSON.parse(decompressFromEncodedURIComponent(raw.slice(1)))
    // Backward compatibility for links created before compressed URLs.
    return JSON.parse(decodeURIComponent(escape(atob(raw.replaceAll('-', '+').replaceAll('_', '/')))))
  } catch { return null }
}
const shareText = 'Ta kam përgatitur një kartolinë speciale 💌'
const shareMessage = (url) => shareText + String.fromCharCode(10) + url
const shortenUrl = (longUrl) => new Promise((resolve, reject) => {
  const callback = 'kartolinaShort_' + Date.now()
  const script = document.createElement('script')
  const cleanup = () => { delete window[callback]; script.remove() }
  const timer = setTimeout(() => { cleanup(); reject(new Error('Short-link timeout')) }, 12000)
  window[callback] = (result) => {
    clearTimeout(timer); cleanup()
    if (result?.shorturl) resolve(result.shorturl)
    else reject(new Error(result?.errormessage || 'Short-link failed'))
  }
  script.onerror = () => { clearTimeout(timer); cleanup(); reject(new Error('Short-link service unavailable')) }
  script.src = 'https://is.gd/create.php?format=json&callback=' + callback + '&url=' + encodeURIComponent(longUrl)
  document.head.appendChild(script)
})

function Header() {
  const [open, setOpen] = useState(false)
  return <header className="topbar">
    <a className="brand" href="#">Kartolina <em>Studio</em></a>
    <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? 'Mbyll' : 'Menu'}</button>
    <nav className={open ? 'open' : ''} onClick={() => setOpen(false)}>
      <a href="#kategorite">Dizajnet</a>
      <a href="#si-funksionon">Si funksionon</a>
      <a className="btn small" href="#krijo">Krijo kartolinë</a>
    </nav>
  </header>
}

function Editor({ selected, setSelected, category, setCategory }) {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ to: '', from: '', message: '', animation: 'sparkle', color: 'original', font: 'serif' })
  const [notice, setNotice] = useState('')
  const preview = useRef(null)
  const set = (key) => (value) => { setForm(f => ({ ...f, [key]: value })); setNotice('') }
  const message = form.message.trim() || selected.title
  const visible = category === 'Të gjitha' ? cards : cards.filter(c => c.category === category)
  const goTo = (n) => { setStep(n); setNotice(''); window.scrollTo({ top: 0 }) }

  const link = () => {
    const { to, from, animation, color, font } = form
    const payload = { v: 1, card: selected.id, theme: selected.theme, title: selected.title, line: selected.line, symbol: selected.symbol, to, from, message, animation, color, font }
    return window.location.origin + window.location.pathname + '#card=' + encodeCard(payload)
  }
  const getShareLink = async () => {
    try { return await shortenUrl(link()) }
    catch { setNotice('Shkurtimi dështoi. Po përdoret linku i plotë.'); return link() }
  }
  const whatsapp = async () => {
    const shortLink = await getShareLink()
    window.open('https://wa.me/?text=' + encodeURIComponent(shareMessage(shortLink)), '_blank', 'noopener,noreferrer')
  }
  const share = async () => {
    const shortLink = await getShareLink()
    if (!navigator.share) {
      window.open('https://wa.me/?text=' + encodeURIComponent(shareMessage(shortLink)), '_blank', 'noopener,noreferrer')
      return
    }
    try {
      await navigator.share({ title: 'Kartolinë për ty', text: shareMessage(shortLink) })
      setNotice('Kartolina u nda!')
    } catch (error) {
      if (error?.name !== 'AbortError') window.open('https://wa.me/?text=' + encodeURIComponent(shareMessage(shortLink)), '_blank', 'noopener,noreferrer')
    }
  }
  const copy = async () => {
    try {
      const shortLink = await getShareLink()
      await navigator.clipboard.writeText(shortLink)
      setNotice('Linku i shkurtër u kopjua!')
    } catch { setNotice('Kopjimi nuk u lejua. Përdor “Ndaje linkun”.') }
  }
  const download = () => {
    const svg = preview.current.querySelector('svg').cloneNode(true)
    svg.querySelector('.fx')?.remove()
    svg.setAttribute('width', '1200')
    svg.setAttribute('height', '1680')
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml;charset=utf-8' }))
    const a = document.createElement('a')
    a.href = url
    a.download = 'kartolina-ime.svg'
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    setNotice('Kartolina u shkarkua.')
  }

  return <main className="editor">
    <ol className="stepper">
      {['Dizajni dhe teksti', 'Dërgo'].map((name, i) => <li key={name}>
        <button onClick={() => goTo(i + 1)} aria-current={step === i + 1 ? 'step' : undefined}><b>{i + 1}</b>{name}</button>
      </li>)}
    </ol>
    <div className="editor-grid">
      <div className={'preview step-' + step} ref={preview}>
        <CardArtwork card={selected} {...form} message={message} />
      </div>
      <div className="panel">
        {step === 1 && <>
          <fieldset><legend>Zgjedh dizajnin</legend>
            <div className="chips scroll">{categories.map(c => <button key={c} className="chip" aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}</div>
            <div className="designs">{visible.map(c => <button key={c.id} className="design" aria-pressed={selected.id === c.id} aria-label={c.title + ', ' + c.category} onClick={() => setSelected(c)}>
              <CardArtwork card={c} /><span>{c.category}</span>
            </button>)}</div>
          </fieldset>
          <label>Për kë është?<input value={form.to} maxLength={40} onChange={e => set('to')(e.target.value)} placeholder="Emri i personit" /></label>
          <label>Nga kush është?<input value={form.from} maxLength={40} onChange={e => set('from')(e.target.value)} placeholder="Emri yt" /></label>
          <label>Mesazhi yt<textarea rows="4" maxLength={400} value={form.message} onChange={e => set('message')(e.target.value)} placeholder={selected.title} /></label>
          <details><summary>Mesazhe të gatshme</summary>
            <div className="presets">{presets.map(p => <button key={p} onClick={() => set('message')(p)}>{p}</button>)}</div>
          </details>
          <button className="btn" onClick={() => goTo(2)}>Vazhdo te dërgimi</button>
        </>}
        {step === 2 && <>
          <h2>Gati për ta dërguar</h2>
          <p>Marrësi e hap linkun dhe i del zarfi me animacion.</p>
          <button className="btn" onClick={share}>Ndaje linkun</button>
          <button className="btn outline" onClick={whatsapp}>Dërgo me WhatsApp</button>
          <button className="btn outline" onClick={copy}>Kopjo linkun</button>
          <button className="btn outline" onClick={download}>Shkarko si SVG</button>
          <button className="link-btn" onClick={() => goTo(1)}>Kthehu</button>
        </>}
        <p className="notice" role="status">{notice}</p>
      </div>
    </div>
  </main>
}

function Home({ choose }) {
  return <main>
    <section className="hero">
      <div>
        <h1>Thuaje me një <em>kartolinë.</em></h1>
        <p>Zgjedh dizajnin, shkruaj urimin dhe dërgoje me link. Krejtësisht falas.</p>
        <a className="btn" href="#krijo">Krijo kartolinën</a>
      </div>
      <div className="hero-card"><CardArtwork card={cards[1]} message="Për ty, me gjithë zemër." animation="petals" /></div>
    </section>
    <section id="kategorite">
      <h2>Për çfarë rasti?</h2>
      <div className="categories">{categories.slice(1).map(name => {
        const card = cards.find(c => c.category === name)
        return <button key={name} onClick={() => choose(card)}><CardArtwork card={card} /><span>{name}</span></button>
      })}</div>
    </section>
    <section id="si-funksionon" className="how">
      <h2>Si funksionon</h2>
      <ol>
        <li><b>1</b>Zgjedh dizajnin.</li>
        <li><b>2</b>Shkruaj urimin.</li>
        <li><b>3</b>Dërgoje me link.</li>
      </ol>
    </section>
  </main>
}

export default function App() {
  const [hash, setHash] = useState(window.location.hash)
  const [selected, setSelected] = useState(cards[0])
  const [category, setCategory] = useState('Të gjitha')
  useEffect(() => {
    const onHash = () => {
      setHash(window.location.hash)
      if (window.location.hash === '#krijo') window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const data = hash.startsWith('#card=') ? decodeCard(hash.slice(6)) : null
  if (data) {
    const card = { ...data, theme: data.theme || 'newyear', symbol: data.symbol || '✦', line: data.line || 'Një urim i veçantë për ty' }
    return <Opening key={hash} card={card} data={data} />
  }
  const choose = (card) => {
    setSelected(card)
    setCategory(card.category)
    window.location.hash = 'krijo'
  }

  return <>
    <Header />
    {hash === '#krijo'
      ? <Editor selected={selected} setSelected={setSelected} category={category} setCategory={setCategory} />
      : <Home choose={choose} />}
    <footer>
      <a className="brand" href="#">Kartolina <em>Studio</em></a>
      <span><a href="#krijo">Krijo kartolinë</a> · © 2027</span><small className="made-by">Made with care by <strong>Lanti</strong> ✦</small>
    </footer>
  </>
}
