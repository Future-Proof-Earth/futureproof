const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

const RADIUS = 10

/** Rounded box centred on the origin, with a tail pointing at `target`. */
export function bubblePath(width, height, target, tailLength) {
  const w = width / 2
  const h = height / 2
  const tail = side => {
    if (!target) return ''
    const vertical = Math.abs(target.y) / h >= Math.abs(target.x) / w
    const facing = vertical ? (target.y < 0 ? 'top' : 'bottom') : (target.x < 0 ? 'left' : 'right')
    if (side !== facing) return ''
    const base = vertical
      ? { x: clamp(target.x, -w + 20, w - 20), y: Math.sign(target.y) * h }
      : { x: Math.sign(target.x) * w, y: clamp(target.y, -h + 18, h - 18) }
    const dx = target.x - base.x
    const dy = target.y - base.y
    const reach = Math.min(1, tailLength / Math.hypot(dx, dy))
    const tip = `${base.x + dx * reach} ${base.y + dy * reach}`
    const along = { top: [1, 0], right: [0, 1], bottom: [-1, 0], left: [0, -1] }[side]
    const point = offset => `${base.x + along[0] * offset} ${base.y + along[1] * offset}`
    return `L${point(-7)}L${tip}L${point(7)}`
  }
  const r = RADIUS
  return [
    `M${-w + r} ${-h}`, tail('top'), `L${w - r} ${-h}Q${w} ${-h} ${w} ${-h + r}`,
    tail('right'), `L${w} ${h - r}Q${w} ${h} ${w - r} ${h}`,
    tail('bottom'), `L${-w + r} ${h}Q${-w} ${h} ${-w} ${h - r}`,
    tail('left'), `L${-w} ${-h + r}Q${-w} ${-h} ${-w + r} ${-h}Z`,
  ].join('')
}

/**
 * S-shaped curve between two boxes, leaving and arriving along `axis`.
 * @param {{x: number, y: number, box: [number, number, number]}} from box is [half width, height above, height below]
 * @param {'x'|'y'} axis
 */
export function linkPath(from, to, axis) {
  const edge = (a, b) => {
    const [side, above, below] = a.box
    if (axis === 'x') return { x: a.x + (b.x > a.x ? side : -side), y: a.y }
    return { x: a.x, y: a.y + (b.y > a.y ? below : -above) }
  }
  const a = edge(from, to)
  const b = edge(to, from)
  const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
  const curve = axis === 'x' ? `${mid.x} ${a.y} ${mid.x} ${b.y}` : `${a.x} ${mid.y} ${b.x} ${mid.y}`
  return { d: `M${a.x} ${a.y}C${curve} ${b.x} ${b.y}`, mid }
}

/** The space a figure takes up, as [half width, height above, height below]. Pass `size` 0 for one without a label. */
export const figureBox = ({ scale, size, group = false }) => [(group ? 54 : 27) * scale, 48 * scale, 34 * scale + size * 1.5]
