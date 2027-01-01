import { useState } from 'react'
import { Link } from 'react-router-dom'
import { COUNTRY, PARTIES, POLICIES } from '../data/tarrow'
import { tippingPolicy } from '../utils/crowd'
import { countMatches } from '../utils/electorate'
import { yesNo } from '../utils/yesNo'
import BreakingPoint from './BreakingPoint'
import PolicyCrowd from './PolicyCrowd'
import ResultTiles from './ResultTiles'

const COLUMNS = ['Policy', 'Most people want', 'By party', 'Everyone', 'Those who care']

function CountryResults({ outcome, votes, ratio, country, number, onRatio, onAnotherCountry, onChangeVotes }) {
  const { winner, wanted, ways, averageChoices } = outcome
  const total = POLICIES.length
  const [byParty, , byCare] = ways.map(results => countMatches(results, wanted))

  // A new country opens on its own policy, so a choice only lasts for the country it was made in.
  const [chosen, setChosen] = useState({ country: null, policy: 0 })
  const policy = chosen.country === country ? chosen.policy : tippingPolicy(country)
  const choose = next => setChosen({ country, policy: next })

  const rows = [
    ['By party', '1 choice'],
    ['Everyone votes on everything', `${total} choices`],
    ['Only those who care', `About ${Math.round(averageChoices)} choices`],
  ]

  return (
    <>
      <p className="question-count" role="status">
        Country {number}: the {PARTIES[winner].name} wins. Its results match what most people want on{' '}
        <strong>{byParty} of {total}</strong> policies. Leaving each policy to those who care matches on{' '}
        <strong>{byCare} of {total}</strong>.
      </p>

      <PolicyCrowd country={country} votes={votes} policy={policy} onPolicy={choose} ratio={ratio} onRatio={onRatio} />

      <h3>All nine policies, decided three ways</h3>
      <p className="results-note">A tick is what most people want. A cross goes against them. Choose one to see its crowd.</p>
      {rows.map(([title, choices], way) => (
        <ResultTiles
          key={title} title={title} choices={choices} results={ways[way]} wanted={wanted} votes={votes}
          policy={policy} onPolicy={choose}
        />
      ))}

      <h3>Where it breaks</h3>
      <BreakingPoint ratio={ratio} />
      <p className="results-note">
        In this model, leaving policies to those who care beats parties when those people are like everyone else.
        When one side is twice as likely to vote, it does worse than parties.
      </p>

      <h3>What this leaves out</h3>
      <ul className="map-list">
        <li>{COUNTRY} and everyone in it are invented. This is a model, and it predicts nothing about a real country.</li>
        <li>Everyone is assumed to know their own mind.</li>
        <li>&ldquo;What most people want&rdquo; ignores how strongly anyone feels.</li>
        <li>Nobody is being lobbied.</li>
      </ul>

      <details className="every-result">
        <summary>See every result</summary>
        <table className="results-table">
          <caption>Every policy, each way</caption>
          <thead><tr>{COLUMNS.map(heading => <th key={heading} scope="col">{heading}</th>)}</tr></thead>
          <tbody>
            {POLICIES.map((name, i) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                <td>{yesNo(wanted[i])}</td>
                {ways.map((results, way) => (
                  <td key={COLUMNS[way + 2]}>
                    {results[i] === wanted[i]
                      ? yesNo(results[i])
                      : <strong className="differs">{yesNo(results[i])}<span> (against most people)</span></strong>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </details>

      <div className="map-actions">
        <button type="button" className="vote-button" onClick={onAnotherCountry}>Try another country</button>
        <button type="button" className="question-back" onClick={onChangeVotes}>Change my votes</button>
        <Link className="question-back" to="/composition-over-inheritance">Read the idea behind this</Link>
      </div>
    </>
  )
}

export default CountryResults
