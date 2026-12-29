export function buildTree(top) {
  const nodes = []
  const visit = ({ text, leadsTo = [] }, id, parent, depth) => {
    const node = { id, text, parent, depth, leadsTo: leadsTo.map((_, i) => `${id}.${i}`) }
    nodes.push(node)
    leadsTo.forEach((child, i) => visit(child, node.leadsTo[i], id, depth + 1))
  }
  visit(top, '0', null, 0)
  return { nodes, byId: Object.fromEntries(nodes.map(node => [node.id, node])), topId: '0', total: nodes.length - 1 }
}

export function waitingCount({ byId, topId }, opened) {
  return [topId, ...opened].flatMap(id => byId[id].leadsTo).filter(id => !opened.has(id)).length
}

export function pathTo({ byId }, id) {
  const { parent } = byId[id]
  return parent ? [...pathTo({ byId }, parent), byId[id]] : [byId[id]]
}

// Dead ends share the width equally, and every other question sits centred above the ones it leads to.
export function layoutTree({ nodes, byId, topId }, width, height) {
  const deadEnds = nodes.filter(node => node.leadsTo.length === 0).length
  const levels = 1 + Math.max(...nodes.map(node => node.depth))
  const places = {}
  let used = 0
  const place = id => {
    const { leadsTo, depth } = byId[id]
    const below = leadsTo.map(place)
    const x = below.length ? (below[0] + below.at(-1)) / 2 : (width * (used++ + 0.5)) / deadEnds
    places[id] = { x, y: (height * (depth + 0.5)) / levels }
    return x
  }
  place(topId)
  return places
}
