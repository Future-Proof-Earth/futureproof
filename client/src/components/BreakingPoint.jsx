import { AVERAGES, POLICIES } from '../data/tarrow'
import { COUNTRIES_PER_AVERAGE } from '../utils/electorate'
import { useCompact } from './scroll/useCompact'

const VIEW = {
  wide: { width: 720, height: 300, left: 34, right: 12, top: 12, bottom: 34, size: 15 },
  compact: { width: 290, height: 230, left: 24, right: 8, top: 10, bottom: 30, size: 13 },
}
const TICKS = [0, 3, 6, 9]

/** The higher line at a ratio. The slider moves in smaller steps than the stored averages. */
function higherLine(ratio) {
  const after = Math.max(1, AVERAGES.findIndex(average => average.ratio >= ratio))
  const [from, to] = [AVERAGES[after - 1], AVERAGES[after]]
  const along = (ratio - from.ratio) / (to.ratio - from.ratio)
  return Math.max(...['party', 'caring'].map(way => from[way] + (to[way] - from[way]) * along))
}

function BreakingPoint({ ratio }) {
  const { width, height, left, right, top, bottom, size } = useCompact() ? VIEW.compact : VIEW.wide
  const x = value => left + (value - 1) * (width - left - right)
  const y = value => height - bottom - (value / POLICIES.length) * (height - top - bottom)
  const path = way => `M${AVERAGES.map(average => `${x(average.ratio)} ${y(average[way])}`).join('L')}`

  return (
    <figure className="breaking-point">
      <figcaption>How many of {POLICIES.length} results match most people, as one side gets keener</figcaption>
      <svg viewBox={`0 0 ${width} ${height}`} fontSize={size} aria-hidden="true">
        {TICKS.map(tick => (
          <g key={tick}>
            <path className="chart-grid" d={`M${left} ${y(tick)}H${width - right}`} />
            <text x={left - 8} y={y(tick) + size * 0.35} textAnchor="end">{tick}</text>
          </g>
        ))}
        <path className="chart-party" d={path('party')} />
        <path className="chart-caring" d={path('caring')} />
        <text x={width - right} y={y(AVERAGES.at(-1).party) - size * 0.6} textAnchor="end">By party</text>
        <text x={x(1.3)} y={y(AVERAGES[2].caring)} fontWeight="700">Only those who care</text>
        <path className="breaking-marker" transform={`translate(${x(ratio)} 0)`} d={`M0 ${y(higherLine(ratio))}V${height - bottom}`} />
        <text x={left} y={height - 8}>Equally keen</text>
        <text x={width - right} y={height - 8} textAnchor="end">Twice as keen</text>
      </svg>
      <div className="visually-hidden">
        <table>
          <caption>Every setting, averaged over {COUNTRIES_PER_AVERAGE} countries</caption>
          <thead><tr><th scope="col">Times as likely to vote</th><th scope="col">By party</th><th scope="col">Only those who care</th></tr></thead>
          <tbody>
            {AVERAGES.map(({ ratio: setting, party, caring }) => (
              <tr key={setting}><th scope="row">{setting}</th><td>{party.toFixed(1)}</td><td>{caring.toFixed(1)}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  )
}

export default BreakingPoint
