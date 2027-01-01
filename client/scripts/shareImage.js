// Draws public/share.png, the picture shown when a link to the site is shared. Run with npm run share-image.
import { chromium } from '@playwright/test'
import { wealthTaxQuestions } from '../src/data/wealthTaxQuestions.js'
import { SHARE_IMAGE } from '../src/pages.js'
import { buildTree, layoutTree, pathTo } from '../src/utils/questionTree.js'

const { width, height } = SHARE_IMAGE
const [mapWidth, mapHeight] = [width - 80, 390]

const tree = buildTree(wealthTaxQuestions)
const places = layoutTree(tree, mapWidth, mapHeight)
const deepest = tree.nodes.reduce((a, b) => (b.depth > a.depth ? b : a))
const lit = new Set(pathTo(tree, deepest.id).map(({ id }) => id))
const questions = tree.nodes.filter(({ parent }) => parent).sort((a, b) => lit.has(a.id) - lit.has(b.id))

const line = ({ id, parent }) => `<line x1="${places[parent].x}" y1="${places[parent].y}" x2="${places[id].x}" y2="${places[id].y}"
  stroke="white" stroke-opacity="${lit.has(id) ? 1 : 0.35}" stroke-width="${lit.has(id) ? 4 : 1}" />`
const dot = ({ id }) => `<circle cx="${places[id].x}" cy="${places[id].y}" r="${lit.has(id) ? 8 : 3}" fill="white" fill-opacity="${lit.has(id) ? 1 : 0.6}" />`

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width, height } })
await page.setContent(`
  <link href="https://fonts.googleapis.com/css2?family=Raleway:wght@300;700&display=block" rel="stylesheet">
  <style>
    body { margin: 0; padding: 40px; color: white; font-family: Raleway, sans-serif; text-align: center;
      background: linear-gradient(135deg, #667eea, #8948c9); }
    h1 { margin: 0; font-size: 84px; line-height: 1; }
    p { margin: 16px 0 24px; font-size: 34px; font-weight: 300; }
    svg { display: block; }
  </style>
  <h1>Futureproof</h1>
  <p>Removing ego from decision making</p>
  <svg width="${mapWidth}" height="${mapHeight}">
    ${questions.map(line).join('')}${[...questions, tree.byId[tree.topId]].map(dot).join('')}
  </svg>`, { waitUntil: 'networkidle' })
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: `public${SHARE_IMAGE.path}` })
await browser.close()
