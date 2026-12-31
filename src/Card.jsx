// Kartolina eshte nje SVG e vetme: parapamja, linku dhe shkarkimi duken njesoj.
const many = (n) => Array.from({ length: n }, (_, i) => i)

// [sfondi 1, sfondi 2, teksti, ornamenti, gjethet/detajet]
const themes = {
  rose: ['#fbf1ec', '#f0dcd7', '#6b1f38', '#9d3b58', '#7d8b6c'],
  sun: ['#fff6e3', '#f3dfb9', '#6d4319', '#c9702f', '#b08a3c'],
  sage: ['#f4f4ea', '#dfe6d6', '#33483a', '#7f9477', '#5f7658'],
  ivory: ['#fffdf7', '#eee5d5', '#5d4a38', '#c49a8c', '#8f9a7c'],
  blue: ['#eff4f5', '#d7e3e8', '#27465a', '#5d8199', '#4f7189'],
  wine: ['#6d2440', '#3b0f22', '#fbe9dc', '#e2a0ae', '#c9a46a'],
  newyear: ['#2b3760', '#0d1228', '#fff3d2', '#e8c77f', '#e8c77f'],
  midnight: ['#4d3050', '#181024', '#fbe0cd', '#d08ba0', '#b9957a'],
  gold: ['#57421f', '#1c150c', '#fbeab4', '#e0bd6c', '#e0bd6c'],
  pearl: ['#fffefb', '#e9ded2', '#5f4a42', '#c4a092', '#9d9a85'],
}
const colors = {
  rose: ['#fbeae6', '#eac4bd', '#6b1f38', '#a84a62', '#8d7f66'],
  midnight: ['#2f3d68', '#10162e', '#f8e8bf', '#d9b877', '#d9b877'],
  emerald: ['#e9f0e8', '#b3c6b5', '#1f3f31', '#3f7358', '#2f5e4a'],
  lavender: ['#f5f0ff', '#d6c9ec', '#43305c', '#8a6fb5', '#7a8a72'],
  sunset: ['#b8545c', '#6e2c4c', '#fff4e2', '#ffd09a', '#ffe0b4'],
  ocean: ['#eaf6f6', '#a9ced5', '#14384a', '#39748a', '#3f7b72'],
}
const fonts = {
  serif: { family: "'Cormorant Garamond', Georgia, serif", weight: 600, style: 'normal', width: 0.47 },
  modern: { family: "'DM Sans', Arial, sans-serif", weight: 600, style: 'normal', width: 0.56 },
  script: { family: "'Cormorant Garamond', Georgia, serif", weight: 500, style: 'italic', width: 0.45 },
}

function wrap(text, max) {
  const lines = []
  for (const paragraph of String(text).split('\n')) {
    let line = ''
    for (let word of paragraph.split(/\s+/).filter(Boolean)) {
      while (Array.from(word).length > max) {
        if (line) { lines.push(line); line = '' }
        lines.push(Array.from(word).slice(0, max).join(''))
        word = Array.from(word).slice(max).join('')
      }
      const next = line ? line + ' ' + word : word
      if (Array.from(next).length > max) { lines.push(line); line = word } else line = next
    }
    if (line) lines.push(line)
  }
  return lines
}

function fit(text, ratio) {
  let size = 32, lines
  do {
    size -= 1
    lines = wrap(text, Math.floor(236 / (size * ratio)))
  } while (size > 8 && lines.length * size * 1.22 > 180)
  return { size, lines }
}

function Bloom({ x, y, s = 1, color }) {
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[[8, 46], [7, 34], [6, 23], [5, 13]].map(([n, r], layer) => many(n).map(i =>
      <path key={layer + '-' + i} transform={`rotate(${(360 / n) * i + layer * 23})`}
        d={`M0 0C${-r * 0.75} ${-r * 0.35} ${-r * 0.6} ${-r} 0 ${-r}C${r * 0.6} ${-r} ${r * 0.75} ${-r * 0.35} 0 0Z`}
        fill={color} fillOpacity={0.3 + layer * 0.08} stroke={color} strokeWidth=".6" />))}
    <circle r="3.5" fill="#d9b678" />
  </g>
}

function Sprig({ x, y, r, color }) {
  return <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d="M0 0C10 -30 8 -62 -4 -92" fill="none" stroke={color} strokeWidth="1.2" />
    {many(6).map(i => <path key={i} transform={`translate(${5 - Math.abs(i - 2)} ${-14 - i * 13}) rotate(${i % 2 ? 52 : -52})`}
      d="M0 0C-8 -8 -7 -20 0 -27C7 -20 8 -8 0 0Z" fill={color} fillOpacity=".6" />)}
  </g>
}

function Burst({ x, y, r, color }) {
  return <g transform={`translate(${x} ${y})`} stroke={color} fill={color}>
    {many(14).map(i => <g key={i} transform={`rotate(${(360 / 14) * i})`}>
      <path d={`M0 ${-r * 0.3}V${-r * (i % 2 ? 0.7 : 1)}`} strokeWidth="1" strokeLinecap="round" />
      <circle cy={-r * (i % 2 ? 0.82 : 1.12)} r="1.2" />
    </g>)}
  </g>
}

function Balloon({ x, y, color, o }) {
  return <g transform={`translate(${x} ${y})`} fill={color} fillOpacity={o}>
    <ellipse rx="19" ry="24" /><path d="M0 23l-5 7h10z" />
    <path d="M0 30c-9 16 9 26 0 46" fill="none" stroke={color} strokeWidth=".8" />
  </g>
}

function Ornament({ theme, main, leaf }) {
  if (theme === 'newyear' || theme === 'gold') return <g>
    <Burst x={48} y={58} r={32} color={main} /><Burst x={256} y={46} r={22} color={main} /><Burst x={262} y={350} r={18} color={main} />
  </g>
  if (theme === 'sun') return <g>
    <Balloon x={44} y={54} color={main} o=".75" /><Balloon x={76} y={32} color={leaf} o=".55" /><Balloon x={258} y={50} color={main} o=".45" />
    {many(18).map(i => <rect key={i} x={20 + ((i * 71) % 262)} y={340 + ((i * 29) % 40)} width="4" height="9" rx="1" fill={i % 2 ? main : leaf} transform={`rotate(${i * 47} ${22 + ((i * 71) % 262)} ${344 + ((i * 29) % 40)})`} />)}
  </g>
  if (theme === 'sage' || theme === 'blue') return <g>
    <Sprig x={30} y={112} r={-10} color={leaf} /><Sprig x={46} y={92} r={46} color={main} />
    <Sprig x={270} y={388} r={-12} color={leaf} /><Sprig x={254} y={398} r={-58} color={main} />
  </g>
  return <g>
    <Sprig x={32} y={46} r={112} color={leaf} /><Sprig x={32} y={46} r={176} color={leaf} /><Bloom x={28} y={34} s={0.9} color={main} />
    <Sprig x={268} y={376} r={-66} color={leaf} /><Sprig x={268} y={376} r={2} color={leaf} /><Bloom x={276} y={390} color={main} />
    {(theme === 'ivory' || theme === 'pearl') && <g fill="none" stroke="#b7935a" strokeWidth="1.6"><circle cx="140" cy="86" r="17" /><circle cx="160" cy="86" r="17" /></g>}
  </g>
}

function Effects({ animation, main }) {
  if (animation === 'none') return null
  const n = animation === 'sparkle' ? 9 : 14
  return <g className={'fx fx-' + animation} aria-hidden="true">
    {many(n).map(i => {
      const x = 18 + ((i * 83) % 264), y = 20 + ((i * 131) % 370), style = { animationDelay: -i * 0.37 + 's' }
      if (animation === 'confetti') return <rect key={i} style={style} x={x} y={y} width="4" height="8" rx="1" fill={`hsl(${i * 27} 70% 66%)`} />
      return <text key={i} style={style} x={x} y={y} fontSize={animation === 'petals' ? 12 : 10} fill={main}>{animation === 'petals' ? '✿' : '✦'}</text>
    })}
  </g>
}

export default function CardArtwork({ card, to, from, message, animation = 'none', color = 'original', font = 'serif' }) {
  const theme = themes[card.theme] ? card.theme : 'newyear'
  const [a, b, ink, main, leaf] = colors[color] || themes[theme]
  const type = fonts[font] || fonts.serif
  const { size, lines } = fit(message || card.title, type.width)
  const top = 218 - ((lines.length - 1) * size * 1.22) / 2
  const id = `bg-${theme}-${color}`
  const sans = "'DM Sans', Arial, sans-serif"

  return <svg className="artwork" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 420" role="img" aria-label={message || card.title}>
    <defs><radialGradient id={id} cx="50%" cy="42%" r="75%"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></radialGradient></defs>
    <rect width="300" height="420" fill={`url(#${id})`} />
    <Ornament theme={theme} main={main} leaf={leaf} />
    <rect x="11" y="11" width="278" height="398" fill="none" stroke={main} strokeOpacity=".45" />
    <Effects animation={animation} main={main} />
    <g textAnchor="middle" fill={ink}>
      <text x="150" y="40" fontFamily={sans} fontSize="7.5" letterSpacing="2.4">{theme === 'newyear' ? 'MIRË SE VJEN 2027' : 'PËR TY, ME DASHURI'}</text>
      <text x="150" y="108" fontSize="20" fill={main}>{card.symbol}</text>
      <text x="150" y={Math.min(top - size - 6, 132)} fontFamily={sans} fontSize="9" letterSpacing=".6">{card.line}</text>
      <text fontFamily={type.family} fontWeight={type.weight} fontStyle={type.style} fontSize={size}>
        {lines.map((line, i) => <tspan key={i} x="150" y={top + i * size * 1.22}>{line}</tspan>)}
      </text>
      <text x="150" y="332" fontFamily={sans} fontSize="10">{to ? 'Për ' + to : 'Për dikë të veçantë'}</text>
      <text x="150" y="388" fontFamily={sans} fontSize="8" letterSpacing="1.2">me dashuri, {from || 'dikush që të do'}</text>
    </g>
  </svg>
}
