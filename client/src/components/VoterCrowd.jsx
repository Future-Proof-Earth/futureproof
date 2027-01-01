import { useEffect, useMemo, useRef, useState } from 'react'
import { crowdFor, layoutCrowd } from '../utils/crowd'
import { yesNo } from '../utils/yesNo'
import '../styles/crowd.css'

const COLOURS = { yes: '#ffe08a', no: '#9df3ff' }
const TRAVEL_MS = 450
const VISITOR_RADIUS = 5

const Counts = ({ block, title, sides }) => (
  <p className="crowd-counts" data-block={block}>
    <strong className="crowd-yes">Yes {sides.yes}</strong> <span>{title}</span> <strong className="crowd-no">No {sides.no}</strong>
  </p>
)

function verdict(wanted, decided) {
  const winner = `${yesNo(decided)} wins`
  return wanted === decided ? `${winner}, as most people want` : `${winner}, but most people want ${yesNo(wanted).toLowerCase()}`
}

function draw(context, { places, radius, height }, dots, progress, width) {
  const dot = ([x, y], size = radius) => {
    context.beginPath()
    context.arc(x, y, size, 0, Math.PI * 2)
    context.fill()
  }
  context.clearRect(0, 0, width, height)
  const travelling = ({ home, booth }, i) => {
    const along = progress[i] ** 2 * (3 - 2 * progress[i])
    return along === 0 ? null : home.map((from, axis) => from + (booth[axis] - from) * along)
  }
  places.forEach((place, i) => {
    context.fillStyle = dots[i].yes ? COLOURS.yes : COLOURS.no
    context.globalAlpha = dots[i].votes ? 1 : 0.38
    dot(place.home)
    const now = travelling(place, i)
    context.globalAlpha = 1
    if (now) dot(now)
  })
  context.globalAlpha = 0.9
  context.fillStyle = 'white'
  context.fillRect(width / 2 - 1, 0, 2, height)

  // Drawn last, so nobody stands in front of the visitor.
  const visitor = dots.findIndex(({ isVisitor }) => isVisitor)
  if (visitor === -1) return
  context.globalAlpha = 1
  const inside = ([x, y]) => [x, y].map((at, axis) => Math.min([width, height][axis] - VISITOR_RADIUS, Math.max(VISITOR_RADIUS, at)))
  for (const place of [places[visitor].home, travelling(places[visitor], visitor)]) if (place) dot(inside(place), VISITOR_RADIUS)
}

/**
 * Everyone in a country on one policy, and below them the ones who vote on it.
 *
 * @param {{ country: import('../utils/electorate').Country, policy: number, ratio: number,
 *   visitorVote?: boolean|null, showVoters?: boolean }} props
 */
function VoterCrowd({ country, policy, ratio, visitorVote = null, showVoters = true }) {
  const canvas = useRef(null)
  const travelled = useRef({ key: null, progress: [] })
  const [width, setWidth] = useState(0)
  const crowd = useMemo(() => crowdFor(country, policy, ratio, visitorVote), [country, policy, ratio, visitorVote])
  const dots = useMemo(() => (showVoters ? crowd.dots : crowd.dots.map(dot => ({ ...dot, votes: false }))), [crowd, showVoters])

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)))
    observer.observe(canvas.current.parentElement)
    return () => observer.disconnect()
  }, [])

  // A new country or policy is a new crowd, so everyone starts from home again.
  useEffect(() => {
    const context = canvas.current.getContext('2d')
    if (!context || width === 0) return
    const layout = layoutCrowd(dots, width)
    const density = window.devicePixelRatio || 1
    canvas.current.width = width * density
    canvas.current.height = layout.height * density
    canvas.current.style.height = `${layout.height}px`
    context.scale(density, density)

    const key = [country, policy, visitorVote]
    if (!travelled.current.key?.every((part, i) => part === key[i])) travelled.current = { key, progress: dots.map(() => 0) }
    const { progress } = travelled.current
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let frame
    let last = performance.now()
    const step = now => {
      const moved = still ? 1 : Math.max(0, now - last) / TRAVEL_MS
      last = now
      dots.forEach(({ votes }, i) => { progress[i] = Math.min(1, Math.max(0, progress[i] + (votes ? moved : -moved))) })
      draw(context, layout, dots, progress, width)
      if (dots.some(({ votes }, i) => progress[i] !== (votes ? 1 : 0))) frame = requestAnimationFrame(step)
    }
    step(last)
    return () => cancelAnimationFrame(frame)
  }, [country, policy, visitorVote, dots, width])

  return (
    <div className="crowd">
      <Counts block="everyone" title={visitorVote === null ? 'Everyone' : "Everyone. You're the white dot"} sides={crowd.everyone} />
      <div className="crowd-picture">
        <canvas ref={canvas} role="img" aria-label="One dot for each person. Yes is on the left and no is on the right. The people who vote are also gathered below." />
      </div>
      {showVoters && <Counts block="voters" title="The ones who vote" sides={crowd.voting} />}
      <p className="crowd-verdict" role="status" data-against={showVoters && crowd.wanted !== crowd.decided}>
        {showVoters && verdict(crowd.wanted, crowd.decided)}
      </p>
    </div>
  )
}

export default VoterCrowd
