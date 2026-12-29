import { bubblePath } from './geometry'

const BODY = 'M-22 32V-2Q-22-14-10-14H10Q22-14 22-2V32Z'
const HEAD = { cy: -30, r: 14 }

/** Positions a shape and fades it between states. Everything in a scene is wrapped in one. */
export const Item = ({ id, state, at, children }) => (
  <g
    className="item"
    data-element={id}
    data-state={state}
    style={{ transform: `translate(${at.x}px, ${at.y}px) scale(${at.s ?? 1})` }}
  >
    {children}
  </g>
)

/** Text split over lines and centred on (x, y). `**word**` renders bold. */
export const Lines = ({ x = 0, y = 0, lines, size, className = 'label' }) => (
  <text className={className} fontSize={size} textAnchor="middle">
    {lines.map((line, row) => (
      <tspan key={row} x={x} y={y + (row - (lines.length - 1) / 2) * size * 1.25 + size * 0.35}>
        {line.split('**').map((part, i) => (i % 2 ? <tspan key={i} className="strong">{part}</tspan> : part))}
      </tspan>
    ))}
  </text>
)

const Figure = ({ x = 0, y = 0, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path className="shape" d={BODY} />
    <circle className="shape" {...HEAD} />
  </g>
)

export const Person = ({ label, scale = 1, size }) => (
  <>
    <Figure scale={scale} />
    {label && <Lines y={32 * scale + size * 0.9} lines={[label]} size={size} />}
  </>
)

export const Group = ({ label, scale = 1, size }) => (
  <>
    <Figure x={-30 * scale} y={-4 * scale} scale={scale * 0.8} />
    <Figure x={30 * scale} y={-4 * scale} scale={scale * 0.8} />
    <Figure scale={scale} />
    <Lines y={32 * scale + size * 0.9} lines={[label]} size={size} />
  </>
)

/** @param {{ people: [number, number][], scale: number }} props */
export const Crowd = ({ people, scale }) => people.map(([x, y]) => <Figure key={`${x},${y}`} x={x} y={y} scale={scale} />)

export const Television = ({ scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <path className="shape" d="M-34-26H34V18H-34ZM-4 18V26M4 18V26M-16 27H16" />
    <clipPath id="tv-screen"><rect x="-30" y="-22" width="60" height="36" /></clipPath>
    <rect className="screen" x="-30" y="-22" width="60" height="36" />
    <g clipPath="url(#tv-screen)"><Figure y={8} scale={0.62} /></g>
  </g>
)

export const DataPoint = ({ size }) => (
  <>
    <path className="shape" d="M-38-12V12C-38 21 38 21 38 12V-12" />
    <ellipse className="shape" cy="-12" rx="38" ry="7" />
    <Lines y={6} lines={['Data point']} size={size} className="on-shape" />
  </>
)

/** @param {{ lines: string[], width: number, size: number, target?: {x: number, y: number} }} props target is relative to the bubble's centre */
export const Bubble = ({ lines, width, size, target, tail = 20 }) => (
  <>
    <path className="shape bubble" d={bubblePath(width, lines.length * size * 1.25 + 18, target, tail)} />
    <Lines lines={lines} size={size} className="on-shape" />
  </>
)

/** A dashed line that draws itself in: the solid mask is what animates, so the dashes stay still. It also cuts a gap for the label. */
export const Link = ({ id, state, path, label, size }) => (
  <g className="link" data-element={id} data-state={state}>
    <mask id={`mask-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1000">
      <path className="link-reveal" d={path.d} pathLength="1" />
      {label && <ellipse cx={path.mid.x} cy={path.mid.y} rx={label.width / 2} ry={label.lines.length * size * 0.75} />}
    </mask>
    <path className="link-line" d={path.d} mask={`url(#mask-${id})`} />
    {label && <Lines x={path.mid.x} y={path.mid.y} lines={label.lines} size={size} className="label" />}
  </g>
)

export const Frame = ({ width, height, label, size }) => (
  <>
    <rect className="frame" width={width} height={height} rx="12" />
    <Lines {...label} lines={["What you don't see"]} size={size} />
  </>
)

const ICONS = {
  heart: 'M0 13C-20 0-14-13-7-13C-3-13 0-10 0-8C0-10 3-13 7-13C14-13 20 0 0 13Z',
  drop: 'M0-14C6-4 10 0 10 5A10 10 0 0 1-10 5C-10 0-6-4 0-14Z',
  bolt: 'M3-15L-9 2H-1L-4 15L9-4H1Z',
  house: 'M-14 0L0-13L14 0H10V13H-10V0Z',
  missile: 'M0-17C7-10 6-3 6 4L11 12H5V15H-5V12H-11L-6 4C-6-3-7-10 0-17Z',
}

export const Icon = ({ name, scale = 1 }) => (name === 'pound'
  ? <text className="icon icon-pound" fontSize={26 * scale} y={9 * scale} textAnchor="middle">£</text>
  : <path className={`icon icon-${name}`} d={ICONS[name]} transform={`scale(${scale}) rotate(${name === 'missile' ? 60 : 0})`} />)

/** Rows of dashes standing in for paragraphs of policy. */
export const Dashes = ({ width, top, bottom, gap = 9 }) => {
  const rows = Math.max(0, Math.floor((bottom - top) / gap) + 1)
  const d = Array.from({ length: rows }, (_, row) => `M${-width / 2} ${top + row * gap}H${width / 2}`).join('')
  return <path className="dashes" d={d} />
}

export const Manifesto = ({ title, party, width, height, size }) => {
  const heading = title.length * size * 1.25
  return (
    <g className={`manifesto party-${party}`}>
      <rect className="shape" x={-width / 2} y={-height / 2} width={width} height={height} rx="4" />
      <Lines y={-height / 2 + 10 + heading / 2} lines={title} size={size} className="on-shape" />
      <Dashes width={width - 20} top={-height / 2 + heading + 22} bottom={height / 2 - 10} />
    </g>
  )
}

/** A pie of how much the voter agrees with. `agree` is a percentage. */
export const Pie = ({ agree, radius }) => {
  const angle = (1 - agree / 100) * 2 * Math.PI
  const edge = `${radius * Math.sin(angle)} ${-radius * Math.cos(angle)}`
  return (
    <>
      <circle className="pie-agree" r={radius} />
      <path className="pie-disagree" d={`M0 0V${-radius}A${radius} ${radius} 0 ${angle > Math.PI ? 1 : 0} 1 ${edge}Z`} />
    </>
  )
}
