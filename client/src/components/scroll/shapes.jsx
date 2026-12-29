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
