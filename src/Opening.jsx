import { useEffect, useState } from 'react'
import CardArtwork from './Card.jsx'
import './opening.css'

export default function Opening({ card, data }) {
  const [stage, setStage] = useState('closed')

  useEffect(() => {
    if (stage !== 'opening') return
    const timer = setTimeout(() => setStage('revealed'), 2300)
    return () => clearTimeout(timer)
  }, [stage])

  useEffect(() => { window.scrollTo(0, 0) }, [stage])

  const open = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setStage(reduced ? 'revealed' : 'opening')
  }

  return <main className={'opening stage-' + stage}>
    <div className="dust" aria-hidden="true">{Array.from({ length: 28 }, (_, i) => <i key={i} style={{ '--x': (i * 37) % 100, '--y': (i * 53) % 100, '--d': (i % 7) * -1.3 + 's' }} />)}</div>
    <div className="opening-brand">KARTOLINA STUDIO</div>

    {stage !== 'revealed' ? <section className="intro">
      <p className="intro-kicker">Ke marrë një kartolinë</p>
      <h1>{data.to ? data.to + ',' : 'Për ty,'}<br /><em>dikush të mendoi.</em></h1>
      <button className="envelope" onClick={open} disabled={stage === 'opening'} aria-label="Hap zarfin">
        <span className="env-back" />
        <span className="env-letter"><small>{card.line}</small><b>{card.title}</b></span>
        <span className="env-front" />
        <span className="env-flap" />
        <span className="env-seal">K</span>
      </button>
      <p className="intro-hint">{stage === 'closed' ? 'Prek zarfin për ta hapur' : 'Po hapet…'}</p>
      <div className="opening-credit">Made by <strong>Lanti</strong> ✦</div>
    </section> : <section className="reveal">
      <div className="reveal-card">
        <CardArtwork card={card} to={data.to} from={data.from} message={data.message || data.title} animation={data.animation || 'sparkle'} color={data.color || 'original'} font={data.font || 'serif'} />
      </div>
      <a className="reveal-cta" href={window.location.origin + window.location.pathname}>Krijo kartolinën tënde →</a>
      <button className="replay" onClick={() => setStage('closed')}>Shihe hapjen përsëri</button>
      <div className="opening-credit">Made by <strong>Lanti</strong> ✦</div>
    </section>}
  </main>
}
