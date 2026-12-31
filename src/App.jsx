import { useMemo, useState } from 'react'
import './App.css'

const categories = ['Të gjitha', 'Vit i Ri', 'Ditëlindje', 'Dashuri', 'Dasma', 'Faleminderit', 'Urime']
const cards = [
  { id: 0, category: 'Vit i Ri', title: 'Gëzuar 2027!', tag: 'Koleksion special', theme: 'newyear', symbol: '✦', line: 'Një vit i ri, plot mundësi' },
  { id: 1, category: 'Dashuri', title: 'Një trëndafil për ty', tag: 'Më romantikja', theme: 'rose', symbol: '✿', line: 'Për dikë shumë të veçantë' },
  { id: 2, category: 'Ditëlindje', title: 'Dita jote e bukur', tag: 'Bestseller', theme: 'sun', symbol: '✷', line: 'Sot festojmë ty' },
  { id: 3, category: 'Faleminderit', title: 'Me mirënjohje', tag: 'Minimal', theme: 'sage', symbol: '❧', line: 'Faleminderit nga zemra' },
  { id: 4, category: 'Dasma', title: 'Dy zemra, një rrugëtim', tag: 'Elegant', theme: 'ivory', symbol: '∞', line: 'Urime për fillimin e ri' },
  { id: 5, category: 'Urime', title: 'Për suksesin tënd', tag: 'E veçantë', theme: 'blue', symbol: '✧', line: 'E meritove çdo sukses' },
  { id: 6, category: 'Dashuri', title: 'Gjithmonë pranë teje', tag: 'Romantike', theme: 'wine', symbol: '♥', line: 'Për ty, me gjithë dashurinë' },
  { id: 7, category: 'Dashuri', title: 'Letër dashurie', tag: 'Falas për të gjithë', theme: 'midnight', symbol: '♡', line: 'Për dashurinë që s’ka fund' },
  { id: 8, category: 'Urime', title: 'Arti i festimit', tag: 'PREMIUM · €2.49', theme: 'gold', symbol: '✧', line: 'Sot është dita jote', premium: true },
  { id: 9, category: 'Dasma', title: 'Përgjithmonë bashkë', tag: 'PREMIUM · €2.49', theme: 'pearl', symbol: '∞', line: 'Dy shpirtra, një histori', premium: true },
]
const presets = ['Gëzuar 2027! Paç shëndet, dashuri dhe suksese!', 'Qoftë ky vit plot dritë e mundësi të reja.', 'Faleminderit që ishe pjesë e vitit tim.', 'Me shumë dashuri dhe urimet më të mira!']

function CardArtwork({ card, to, from, message, compact = false, animation = 'sparkle', color = 'original', font = 'serif' }) {
  return <div className={'artwork ' + card.theme + ' color-' + color + ' font-' + font + (compact ? ' compact' : '') + ' motion-' + animation}>
    <div className="art-grain" />{animation === "confetti" && <div className="card-confetti" aria-hidden="true">{Array.from({length:22},(_,i)=><i key={i} style={{"--i":i}} />)}</div>}{animation === "petals" && <div className="card-petals" aria-hidden="true">{Array.from({length:12},(_,i)=><i key={i} style={{"--i":i}}>✿</i>)}</div>}{(card.theme === "newyear" || animation === "sparkle") && <div className="fireworks" aria-hidden="true"><i>✧</i><i>✦</i><i>✧</i><i>✷</i><i>✦</i></div>}
    <div className="art-top">{card.theme === 'newyear' ? '31 DHJETOR 2026 · MIRË SE VJEN 2027' : 'PËR TY, ME DASHURI'}</div>
    <div className="flower-mark">{card.symbol}</div>
    <div className="art-copy"><span className="art-kicker">{card.line}</span><strong>{message || card.title}</strong><span className="art-to">{to ? 'Për ' + to : 'Për dikë të veçantë'}</span></div>
    <div className="art-bottom"><span>me dashuri, {from || 'dikush që të do'}</span><span>✧</span></div>
  </div>
}

export default function App() {
  const [active, setActive] = useState('Të gjitha')
  const [selected, setSelected] = useState(cards[0])
  const [to, setTo] = useState('')
  const [from, setFrom] = useState('')
  const [message, setMessage] = useState('')
  const [showEditor, setShowEditor] = useState(false)
  const [notice, setNotice] = useState('')
  const [animation, setAnimation] = useState('confetti')
  const [color, setColor] = useState('rose')
  const [font, setFont] = useState('serif')
  const visible = useMemo(() => active === 'Të gjitha' ? cards : cards.filter(c => c.category === active), [active])
  const finalMessage = message.trim() || selected.title

  const downloadCard = () => {
    const safe = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
    const palette = { rose:['#f8eee8','#6f233c','#b84b65'], sun:['#fbf0d7','#765027','#d4a34e'], sage:['#eef0e5','#405747','#9aa887'], ivory:['#f8f4eb','#725d4b','#c5ae8e'], blue:['#e9eef1','#344e62','#819bad'], wine:['#f1e3e5','#5c1730','#a63f5c'], newyear:['#10152d','#fff0c2','#e4ae55'], midnight:['#21162f','#f7d8c2','#b78b76'], gold:['#302416','#f7e3a8','#c9a65c'], pearl:['#fffdf8','#70564c','#c6ad9a'] }
    const [bg, ink, accent] = palette[selected.theme] || palette.rose
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1500" viewBox="0 0 1200 1500"><rect width="1200" height="1500" fill="' + bg + '"/><rect x="42" y="42" width="1116" height="1416" rx="12" fill="none" stroke="' + accent + '" stroke-opacity=".5" stroke-width="2"/><text x="600" y="145" text-anchor="middle" font-family="Georgia" font-size="25" letter-spacing="8" fill="' + ink + '">PËR TY, ME DASHURI</text><text x="600" y="490" text-anchor="middle" font-family="Georgia" font-size="240" fill="' + accent + '">' + safe(selected.symbol) + '</text><text x="600" y="690" text-anchor="middle" font-family="Georgia" font-size="38" fill="' + ink + '">' + safe(selected.line) + '</text><foreignObject x="130" y="750" width="940" height="300"><div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Georgia,serif;font-size:58px;line-height:1.25;text-align:center;color:' + ink + ';">' + safe(finalMessage) + '</div></foreignObject><text x="600" y="1150" text-anchor="middle" font-family="Georgia" font-size="32" fill="' + ink + '">' + safe(to ? 'Për '+to : 'Për dikë të veçantë') + '</text><text x="600" y="1350" text-anchor="middle" font-family="Georgia" font-size="27" fill="' + ink + '">me dashuri, ' + safe(from || 'dikush që të do') + '</text></svg>'
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = url; a.download = 'kartolina-ime.svg'; a.click()
    URL.revokeObjectURL(url)
    setNotice('Kartolina u shkarkua!')
  }
  const shareCard = async () => {
    const payload = { v: 1, card: selected.id, theme: selected.theme, title: selected.title, line: selected.line, symbol: selected.symbol, to, from, message: finalMessage, animation, color, font }
    const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(payload)))).replace(/\\+/g,'-').replace(/\\//g,'_').replace(/=+$/,'')
    const link = window.location.origin + window.location.pathname + '#card=' + encoded
    const shareText = 'Ta kam përgatitur një kartolinë speciale 💌'
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Kartolinë për ty', text: shareText, url: link })
        setNotice('Kartolina u nda me sukses!')
        return
      } catch (error) {
        if (error?.name === 'AbortError') return
      }
    }
    const whatsappUrl = 'https://wa.me/?text=' + encodeURIComponent(shareText + '\\n' + link)
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    setNotice('U hap WhatsApp me linkun e kartolinës. Zgjidhe personin dhe dërgoje.')
  }
  const sharedRaw = window.location.hash.startsWith('#card=') ? window.location.hash.slice(6) : ''
  let sharedCard = null
  try {
    if (sharedRaw) {
      const base64 = sharedRaw.replace(/-/g,'+').replace(/_/g,'/')
      sharedCard = JSON.parse(decodeURIComponent(escape(atob(base64))))
    }
  } catch { sharedCard = null }


  if (sharedCard) {
    const sharedTheme = ['rose','sun','sage','ivory','blue','wine','newyear','midnight','gold','pearl'].includes(sharedCard.theme) ? sharedCard.theme : 'newyear'
    const shared = { ...sharedCard, theme: sharedTheme, symbol: sharedCard.symbol || '✦', line: sharedCard.line || 'Një urim i veçantë për ty' }
    return <main className="shared-page"><div className="shared-stars">✦　✧　✦　✧　✦</div><div className="shared-envelope"><div className="shared-seal">✦</div><div className="eyebrow">KE MARRË NJË KARTOLINË</div><h1>Një urim i veçantë<br/><em>vetëm për ty.</em></h1><p>Dikush ka menduar për ty dhe të ka dërguar disa fjalë nga zemra.</p><div className="shared-card"><CardArtwork card={shared} to={sharedCard.to} from={sharedCard.from} message={sharedCard.message || sharedCard.title} animation={sharedCard.animation || "sparkle"} color={sharedCard.color || "original"} font={sharedCard.font || "serif"}/></div><div className="shared-sign">Me dashuri, {sharedCard.from || 'dikush i veçantë'} ♡</div><a className="primary-btn" href={window.location.origin + window.location.pathname}>Krijo edhe ti një kartolinë ↗</a></div><div className="shared-footer">KARTOLINA STUDIO · FJALË QË MBAHEN MEND</div></main>
  }
  return <div className="site-shell">
    <header className="topbar"><a className="brand" href="#"><span className="brand-mark">✳</span> kartolina<span className="brand-dot">.</span></a><nav><a href="#koleksioni">Koleksioni</a><a href="#si-funksionon">Si funksionon</a><a href="#ngjyrat">Ngjyrat</a></nav><button className="nav-cta" onClick={() => setShowEditor(true)}>Krijo kartolinë <span>↗</span></button></header>
    <main>
      <section className="hero"><div className="hero-copy"><div className="eyebrow"><span /> KARTOLINË SPECIALE · 2027</div><h1>Një vit i ri.<br/><em>Një mijë arsye për të buzëqeshur.</em></h1><p>Uroji njerëzve të tu një fillim të mbarë me një kartolinë festive, të personalizuar vetëm për ta.</p><div className="hero-actions"><a className="primary-btn" href="#koleksioni">Zbulo kartolinat <span>→</span></a><button className="text-btn" onClick={() => setShowEditor(true)}>Krijo tënden <span>↗</span></button></div><div className="hero-note"><span className="mini-avatars">♡ ✿ ♡</span> Një dedikim i vogël. Një kujtim i madh.</div></div>
        <div className="hero-visual"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><div className="hero-card"><div className="hero-card-top">✧ MIRË SE VJEN 2027 ✧</div><div className="hero-flower">2027</div><div className="hero-card-message">Le të jetë ky vit<br/>i mbushur me dritë.</div><div className="hero-card-bottom">shëndet · dashuri · suksese <span>✦</span></div></div><div className="floating-stamp">MADE<br/>WITH<br/>LOVE</div><div className="hero-caption">KARTOLINA QË FLASIN PËR TY</div></div>
      </section>
      <section className="trust-strip"><span>✧ KARTOLINA SPECIALE 2027</span><span>✧ E PERSONALIZUAR</span><span>✧ GATI NË PAK SEKONDA</span><span>✧ DËRGOHET KUDO</span></section>
      <section className="collection section-wrap" id="koleksioni"><div className="section-heading"><div><div className="eyebrow">GJEJE FJALËN E DUHUR</div><h2>Një kartolinë për <em>çdo ndjenjë.</em></h2></div><p>Zgjidh një dizajn, shto dedikimin tënd dhe bëje dikë të buzëqeshë.</p></div>
        <div className="filters">{categories.map(c => <button key={c} className={active === c ? 'filter active' : 'filter'} onClick={() => setActive(c)}>{c}</button>)}</div>
        <div className="card-grid">{visible.map(card => <article className="product-card" key={card.id}><button className="art-button" onClick={() => {setSelected(card);setAnimation(card.premium ? "confetti" : "sparkle");setShowEditor(true)}} aria-label={'Personalizo ' + card.title}><CardArtwork card={card} compact/></button><div className="product-meta"><div><span className="product-category">{card.category}</span><h3>{card.title}</h3></div><button className="round-arrow" onClick={() => {setSelected(card);setShowEditor(true)}}>↗</button></div><span className="product-tag">{card.tag}</span></article>)}</div>
        <div className="center-action"><button className="outline-btn" onClick={() => setShowEditor(true)}>Krijo kartolinën tënde <span>↗</span></button></div>
      </section>
      <section className="how section-wrap" id="si-funksionon"><div className="how-intro"><div className="eyebrow">AQ E THJESHTË SA E BUKUR</div><h2>Tre hapa.<br/><em>Një kujtim.</em></h2><p>Nuk të duhet letër, zarf apo shumë kohë. Vetëm pak ndjenjë.</p></div><div className="steps"><div className="step"><span>01</span><div><h3>Zgjidh dizajnin</h3><p>Gjej kartolinën që i përshtatet rastit dhe personit.</p></div><b>✧</b></div><div className="step"><span>02</span><div><h3>Shkruaj dedikimin</h3><p>Shto emrat dhe fjalët e tua ose zgjidh një mesazh të gatshëm.</p></div><b>✎</b></div><div className="step"><span>03</span><div><h3>Dërgo buzëqeshjen</h3><p>Shkarko kartolinën ose ndaje menjëherë me WhatsApp.</p></div><b>♡</b></div></div></section>
      <section className="palette-section section-wrap" id="ngjyrat"><div className="eyebrow">NGJYRA QË E BËJNË MOMENTIN TË VEÇANTË</div><h2>Gjeje nuancën <em>tënde.</em></h2><p className="palette-intro">Çdo dizajn, çdo ngjyrë dhe çdo animacion është falas. Personalizoje kartolinën sipas stilit tënd.</p><div className="palette-showcase"><div className="palette-chip"><span className="swatch swatch-rose"></span><b>Rose Gold</b><small>E ngrohtë & romantike</small></div><div className="palette-chip"><span className="swatch swatch-midnight"></span><b>Midnight</b><small>Elegancë e thellë</small></div><div className="palette-chip"><span className="swatch swatch-emerald"></span><b>Emerald</b><small>Natyrale & luksoze</small></div><div className="palette-chip"><span className="swatch swatch-lavender"></span><b>Lavender</b><small>E butë & moderne</small></div><div className="palette-chip"><span className="swatch swatch-sunset"></span><b>Sunset</b><small>E gjallë & festive</small></div><div className="palette-chip"><span className="swatch swatch-ocean"></span><b>Ocean</b><small>Freski & qetësi</small></div></div><button className="primary-btn palette-cta" onClick={() => setShowEditor(true)}>Krijo kartolinën falas ↗</button></section><section className="closing"><div className="closing-flower">✿</div><div className="eyebrow">MOS E LË PËR NESËR</div><h2>Dikush meriton<br/><em>një fjalë të bukur sot.</em></h2><button className="light-btn" onClick={() => setShowEditor(true)}>Krijo kartolinë <span>→</span></button></section>
    </main>
    <footer><a className="brand" href="#"><span className="brand-mark">✳</span> kartolina<span className="brand-dot">.</span></a><span>Fjalë të vogla. Ndjenja të mëdha.</span><span>© 2027 Kartolina Studio</span></footer>
    {showEditor && <div className="modal-backdrop" onMouseDown={e => {if(e.target === e.currentTarget)setShowEditor(false)}}><div className="editor-modal"><div className="modal-confetti" aria-hidden="true">{Array.from({length:34},(_,i)=><i key={i} style={{"--i":i}} />)}</div><div className="editor-head"><div><div className="eyebrow">KRIJO DIÇKA TË VEÇANTË</div><h2>Shkruani kartën</h2></div><button className="close-btn" onClick={() => setShowEditor(false)}>×</button></div><div className="editor-layout"><div className="editor-preview"><CardArtwork card={selected} to={to} from={from} message={finalMessage} animation={animation} color={color} font={font}/><div className="preview-caption">PARAQITJA E KARTOLINËS</div></div><div className="editor-fields"><div className="design-tools"><div className="tool-heading">STUDIO EFEKTESH <span>PREMIUM FEEL</span></div><label>Animacioni<select value={animation} onChange={e=>setAnimation(e.target.value)}><option value="confetti">Confetti celebration</option><option value="sparkle">Magic sparkles</option><option value="petals">Petale romantike</option><option value="none">Minimal / pa animacion</option></select></label><label>Paleta e ngjyrave<select value={color} onChange={e=>setColor(e.target.value)}><option value="original">Origjinale</option><option value="rose">Rose gold</option><option value="midnight">Midnight luxury</option><option value="emerald">Emerald</option><option value="lavender">Lavender</option><option value="sunset">Sunset</option><option value="ocean">Ocean</option></select></label><label>Stili i shkrimit<select value={font} onChange={e=>setFont(e.target.value)}><option value="serif">Elegant serif</option><option value="modern">Modern clean</option><option value="script">Romantic script</option></select></label></div><label>Për<input value={to} onChange={e => setTo(e.target.value)} placeholder="Emri i personit"/></label><label>Nga<input value={from} onChange={e => setFrom(e.target.value)} placeholder="Emri yt"/></label><label>Mesazhi yt<textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Shkruani diçka të bukur..." rows="4"/></label><div className="preset-label">OSE ZGJIDH NJË MESAZH</div><div className="presets">{presets.map(p => <button key={p} onClick={() => setMessage(p)}>{p} <span>+</span></button>)}</div><div className="editor-actions"><button className="primary-btn" onClick={downloadCard}>Shkarko kartolinën ↓</button><button className="outline-btn" onClick={shareCard}>Dërgo si link ↗</button></div>{notice && <div className="notice">{notice}</div>}<small>Version demonstrues · Kartolina shkarkohet si SVG.</small></div></div></div></div>}
  </div>
}
