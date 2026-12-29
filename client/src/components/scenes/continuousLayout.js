import { GOALS, TERMS } from './continuousSteps'

const at = (ids, place) => Object.fromEntries(ids.map((id, i) => [id, place(i)]))

/** Places the goal bars and party terms along the axis. Bars sit at their left edge so they can grow from it. */
function goalChart({ left, width, top, row, bar, axisY, termY, termInset }) {
  const x = percent => left + (percent / 100) * width
  return {
    bars: Object.fromEntries(GOALS.map(goal => [goal.id, { width: x(goal.to) - x(goal.from) - 2, height: bar }])),
    at: {
      axis: { x: left, y: axisY },
      ...Object.fromEntries(GOALS.map(goal => [goal.id, { x: x(goal.from), y: top + goal.row * row }])),
      ...Object.fromEntries(Object.entries(TERMS).map(([id, term]) => [id, { x: x(term.from) + termInset, y: termY }])),
    },
  }
}

const EVENT_X = { wide: [190, 320, 460, 600, 740], portrait: [44, 122, 196, 268, 338] }
const VOTES = [1, 2, 3, 4, 5].map(n => `vote${n}`)

const wideChart = goalChart({ left: 40, width: 820, top: 50, row: 42, bar: 34, axisY: 440, termY: 510, termInset: 40 })
const portraitChart = goalChart({ left: 8, width: 374, top: 18, row: 33, bar: 27, axisY: 318, termY: 362, termInset: 32 })

/** Where everything sits in the continuous scene. See dataDrivenLayout.js for how `at` and `steps` work. */
export const WIDE = {
  view: [900, 620],
  size: 14,
  figure: 1,
  icon: 1.4,
  node: { width: 84, height: 38 },
  timeline: { length: 800, ticks: 80 },
  axis: 820,
  bars: wideChart.bars,
  at: {
    ...wideChart.at,
    voter: { x: 450, y: 310, s: 2.4 },
    timeline: { x: 50, y: 420 }, ticks: { x: 50, y: 420 },
    pandemic: { x: EVENT_X.wide[0], y: 180 }, water: { x: EVENT_X.wide[1], y: 280 }, war: { x: EVENT_X.wide[2], y: 150 },
    energy: { x: EVENT_X.wide[3], y: 80 }, costOfLiving: { x: EVENT_X.wide[4], y: 210 },
    voteStart: { x: 60, y: 500 }, voteEnd: { x: 830, y: 500 },
    ...at(VOTES, i => ({ x: EVENT_X.wide[i] + 26, y: 500 })),
    node1: { x: 70, y: 240 }, node2: { x: 220, y: 150 }, node3: { x: 210, y: 390 }, node4: { x: 330, y: 290 }, node5: { x: 390, y: 110 },
    node6: { x: 470, y: 230 }, node7: { x: 560, y: 160 }, node8: { x: 780, y: 110 }, node9: { x: 680, y: 330 },
  },
  steps: {},
  dropTo: 412,
  voteTop: 428,
}

export const PORTRAIT = {
  view: [390, 440],
  size: 13,
  figure: 0.7,
  icon: 1,
  node: { width: 54, height: 30 },
  timeline: { length: 374, ticks: 44 },
  axis: 374,
  bars: portraitChart.bars,
  at: {
    ...portraitChart.at,
    voter: { x: 195, y: 220, s: 2.6 },
    timeline: { x: 8, y: 310 }, ticks: { x: 8, y: 310 },
    pandemic: { x: EVENT_X.portrait[0], y: 140 }, water: { x: EVENT_X.portrait[1], y: 224 }, war: { x: EVENT_X.portrait[2], y: 90 },
    energy: { x: EVENT_X.portrait[3], y: 180 }, costOfLiving: { x: EVENT_X.portrait[4], y: 60 },
    voteStart: { x: 26, y: 372 }, voteEnd: { x: 358, y: 372 },
    ...at(VOTES, i => ({ x: EVENT_X.portrait[i], y: 372 })),
    node1: { x: 34, y: 170 }, node2: { x: 112, y: 90 }, node3: { x: 114, y: 272 }, node4: { x: 124, y: 186 }, node5: { x: 196, y: 52 },
    node6: { x: 206, y: 146 }, node7: { x: 276, y: 92 }, node8: { x: 356, y: 46 }, node9: { x: 310, y: 230 },
  },
  steps: {},
  dropTo: 304,
  voteTop: 316,
}
