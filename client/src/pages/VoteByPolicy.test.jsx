import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, expect, test } from 'vitest'
import { AVERAGES, PARTIES, POLICIES } from '../data/tarrow'
import { SETTINGS } from '../utils/electorate'
import VoteByPolicy from './VoteByPolicy'

beforeEach(() => { render(<MemoryRouter><VoteByPolicy /></MemoryRouter>) })

const ANSWERS = ['Yes', 'No', 'Leave it']
const MY_VOTES = { 0: 'Yes', 1: 'No', 4: 'No' }

const press = name => fireEvent.click(screen.getByRole('button', { name }))
const answer = (policy, name) => within(screen.getByRole('group', { name: POLICIES[policy] })).getByRole('radio', { name })
const castVotes = (votes = MY_VOTES) => Object.entries(votes).forEach(([policy, name]) => fireEvent.click(answer(policy, name)))
const party = name => screen.getByRole('radio', { name: new RegExp(name, 'i') })
const positions = ({ name }) => within(screen.getByRole('list', { name: new RegExp(name, 'i') })).getAllByRole('listitem').map(item => item.textContent)
const slider = () => screen.getByRole('slider')
const choose = ratio => fireEvent.change(slider(), { target: { value: String(ratio) } })
const summary = () => screen.getAllByRole('status')[0].textContent
const expectVotes = votes => POLICIES.forEach((_, i) => expect(answer(i, votes[i] ?? 'Leave it')).toBeChecked())

function goToResults({ votes = {}, pick = 'None of them' } = {}) {
  castVotes(votes)
  press(/next/i)
  fireEvent.click(party(pick))
  press(/see what happens/i)
  openTable()
}

// The full table is folded away, so open it before reading it.
const openTable = () => { document.querySelector('details').open = true }

// Every table's cells as text, without its row and column headings.
const table = name => within(screen.getByRole('table', { name })).getAllByRole('row')
  .map(row => within(row).queryAllByRole('cell').map(cell => cell.textContent)).filter(cells => cells.length > 0)
const byPolicy = () => table(/every policy/i)
const averages = () => table(/every setting/i)
const WAYS = [/party/i, /everyone/i, /care/i]
const rowOf = way => screen.getByRole('group', { name: WAYS[way] })
const tiles = way => within(rowOf(way)).getAllByRole('radio')
const tileNames = () => WAYS.map((_, way) => tiles(way).map(tile => tile.getAttribute('aria-label')))
const resultOf = cell => cell.match(/^(Yes|No)/)[0]
const firstNumber = cell => Number(cell.match(/\d+/)[0])

// The tiles, the count beside them and the folded table must all tell the same story.
function expectResultsToAgree() {
  const rows = byPolicy().map(cells => cells.map(resultOf))
  expect(rows).toHaveLength(POLICIES.length)
  WAYS.forEach((_, way) => {
    const matches = rows.filter(row => row[way + 1] === row[0]).length
    expect(firstNumber(rowOf(way).textContent)).toBe(matches)
    expect(tiles(way)).toHaveLength(POLICIES.length)
    tiles(way).forEach((tile, i) => {
      const name = tile.getAttribute('aria-label')
      expect(name).toContain(POLICIES[i])
      expect(name).toMatch(rows[i][way + 1] === 'Yes' ? /: yes\b/i : /: no\b/i)
      if (rows[i][way + 1] === rows[i][0]) expect(name).not.toMatch(/against/i)
      else expect(name).toMatch(/against/i)
    })
  })
  expect(firstNumber(rowOf(1).textContent)).toBe(POLICIES.length)
}

const expectNothingBroken = () => {
  expect(document.body).not.toHaveTextContent(/NaN|undefined|null|\b0 of (your )?0\b/)
  for (const cell of screen.queryAllByRole('cell')) expect(cell).not.toBeEmptyDOMElement()
}

test('every policy starts on leave it, and the count follows the votes', () => {
  POLICIES.forEach((_, i) => expect(ANSWERS.map(name => answer(i, name).checked)).toEqual([false, false, true]))
  const counts = () => screen.getByRole('status').textContent.match(/\d+/g).map(Number)
  castVotes()
  expect(counts()).toEqual([3, POLICIES.length, POLICIES.length - 3])
  fireEvent.click(answer(0, 'Leave it'))
  expect(counts()).toEqual([2, POLICIES.length, POLICIES.length - 2])
})

test('results wait for a choice of party, and none of them is a choice', () => {
  press(/next/i)
  expect(screen.getAllByRole('radio')).toHaveLength(PARTIES.length + 1)
  expect(screen.getByRole('button', { name: /see what happens/i })).toBeDisabled()
  fireEvent.click(party('None of them'))
  expect(screen.getByRole('button', { name: /see what happens/i })).toBeEnabled()
})

test('each party says in words where it agrees with the visitor, and only where they voted', () => {
  castVotes()
  press(/next/i)
  for (const { name, positions: held } of PARTIES) {
    const items = positions({ name })
    expect(items).toHaveLength(POLICIES.length)
    const agrees = Object.entries(MY_VOTES).filter(([i, vote]) => held[i] === (vote === 'Yes')).map(([i]) => Number(i))
    items.forEach((text, i) => {
      if (!(i in MY_VOTES)) expect(text).not.toMatch(/agree/i)
      else expect(text).toMatch(agrees.includes(i) ? /\bagrees\b/i : /\bdisagrees\b/i)
    })
    expect(document.body).toHaveTextContent(new RegExp(`${name}.*?\\b${agrees.length} of your 3`))
  }
})

test('someone with no votes and no party still gets whole results', () => {
  press(/next/i)
  expectNothingBroken()
  fireEvent.click(party('None of them'))
  press(/see what happens/i)
  openTable()
  expectResultsToAgree()
  WAYS.forEach((_, way) => expect(rowOf(way)).not.toHaveTextContent(/of your/i))
  expectNothingBroken()
})

test('the summary counts how many of the visitor\'s votes went their way', () => {
  goToResults({ votes: MY_VOTES, pick: PARTIES[1].name })
  const rows = byPolicy().map(cells => cells.map(resultOf))
  const went = [1, 2, 3].map(way => Object.entries(MY_VOTES).filter(([i, vote]) => rows[i][way] === vote).length)
  const mine = WAYS.map((_, way) => Number(rowOf(way).textContent.match(/(\d+) of your 3/)[1]))
  expect(mine).toEqual(went)
  expectNothingBroken()
})

test('changing the setting updates the results, the policies and the announcement', () => {
  goToResults()
  const seen = SETTINGS.map(ratio => {
    choose(ratio)
    expect(slider()).toHaveValue(String(ratio))
    expectResultsToAgree()
    return [tileNames(), byPolicy(), summary()].map(part => JSON.stringify(part))
  })
  const [equal, twice] = [seen[0], seen.at(-1)]
  equal.forEach((part, i) => expect(twice[i]).not.toBe(part))
})

test('a result that goes against most people says so in words', () => {
  goToResults()
  choose(2)
  const results = byPolicy().flatMap(([want, ...ways]) => ways.map(cell => ({ cell, differs: resultOf(cell) !== resultOf(want) })))
  expect(results.some(({ differs }) => differs)).toBe(true)
  for (const { cell, differs } of results) expect(cell !== resultOf(cell)).toBe(differs)
})

test('choosing a tile shows that policy in the crowd, and the arrows move the tiles', () => {
  goToResults()
  const shown = () => screen.getByRole('heading', { name: /\?$/ }).textContent.replace('?', '')
  const chosen = way => tiles(way).findIndex(tile => tile.checked)
  for (const [way, policy] of [[0, 8], [2, 3]]) {
    fireEvent.click(tiles(way)[policy])
    expect(shown()).toBe(POLICIES[policy])
    expect(WAYS.map((_, i) => chosen(i))).toEqual([policy, policy, policy])
  }
  press(/next policy/i)
  expect(chosen(0)).toBe(4)
  press(/another country/i)
  expect(chosen(0)).toBe(POLICIES.indexOf(shown()))
})

test('where it breaks, and what the model leaves out, show without touching the slider', () => {
  goToResults()
  const marker = () => document.querySelector('.breaking-marker').getAttribute('transform')
  const shown = averages()
  expect(shown).toHaveLength(AVERAGES.length)
  shown.forEach((cells, i) => {
    expect(cells.join(' ')).toContain(AVERAGES[i].party.toFixed(1))
    expect(cells.join(' ')).toContain(AVERAGES[i].caring.toFixed(1))
  })
  const before = marker()
  choose(2)
  expect(averages()).toEqual(shown)
  expect(marker()).not.toBe(before)
  expect(screen.getByRole('heading', { name: /leaves out/i })).toBeVisible()
  expect(screen.getAllByRole('table')).toHaveLength(2)
})

test('going back and trying another country keep every vote and the party', () => {
  const pick = PARTIES[2].name
  castVotes()
  press(/next/i)
  fireEvent.click(party(pick))
  press(/back/i)
  expectVotes(MY_VOTES)
  press(/next/i)
  expect(party(pick)).toBeChecked()
  press(/see what happens/i)
  openTable()
  choose(1.4)

  const countries = new Set([JSON.stringify(byPolicy())])
  for (let i = 0; i < 5; i++) {
    press(/another country/i)
    expectResultsToAgree()
    countries.add(JSON.stringify(byPolicy()))
  }
  expect(countries.size).toBeGreaterThan(1)

  expect(slider()).toHaveValue('1.4')

  press(/change my votes/i)
  expectVotes(MY_VOTES)
  press(/next/i)
  expect(party(pick)).toBeChecked()
  press(/see what happens/i)
  expect(slider()).toHaveValue('1.4')
})

test('the crowd counts the visitor, and agrees with the policy table on every policy', () => {
  const agreesWithTable = () => {
    const rows = byPolicy().map(cells => cells.map(resultOf))
    const shown = POLICIES.map(() => {
      const name = screen.getByRole('heading', { name: /\?$/ }).textContent.replace('?', '')
      const [everyone, voters] = ['everyone', 'voters'].map(block => {
        const [yes, no] = document.querySelector(`[data-block="${block}"]`).textContent.match(/\d+/g).map(Number)
        return yes > no ? 'Yes' : 'No'
      })
      const row = rows[POLICIES.indexOf(name)]
      expect([everyone, voters]).toEqual([row[0], row[3]])
      press(/next policy/i)
      return name
    })
    expect(new Set(shown).size).toBe(POLICIES.length)
  }
  goToResults({ votes: MY_VOTES })
  agreesWithTable()
  choose(2)
  agreesWithTable()
})

test('focus moves to a new heading at each step', () => {
  const heading = () => screen.getByRole('heading', { level: 2 })
  const first = heading().textContent
  press(/next/i)
  expect(heading()).toHaveFocus()
  const second = heading().textContent
  fireEvent.click(party('None of them'))
  press(/see what happens/i)
  expect(heading()).toHaveFocus()
  expect(new Set([first, second, heading().textContent]).size).toBe(3)
  press(/change my votes/i)
  expect(heading()).toHaveFocus()
  expect(heading()).toHaveTextContent(first)
})

test('the results lead to the article on composition', () => {
  goToResults()
  expect(screen.getByRole('link')).toHaveAttribute('href', '/composition-over-inheritance')
})
