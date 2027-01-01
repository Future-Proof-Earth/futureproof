import { Link } from 'react-router-dom'
import { AVERAGES, COUNTRY, PARTIES, POLICIES } from '../data/tarrow'
import { countMatches, SETTINGS } from '../utils/electorate'
import { yesNo } from '../utils/yesNo'

const TIMES = { 1: 'Equally likely', 1.25: '1.25 times', 1.5: '1.5 times', 2: 'Twice' }
const WAYS = ['By party', 'Everyone', 'Only those who care']

const Headings = ({ first, rest }) => (
  <thead><tr>{[first, ...rest].map(heading => <th key={heading} scope="col">{heading}</th>)}</tr></thead>
)

const Row = ({ name, cells }) => (
  <tr>
    <th scope="row">{name}</th>
    {cells.map((cell, i) => <td key={i}>{cell}</td>)}
  </tr>
)

function CountryResults({ outcome, votes, ratio, country, onRatio, onAnotherCountry, onChangeVotes }) {
  const { winner, wanted, ways, averageChoices } = outcome
  const voted = votes.filter(vote => vote !== null).length
  const matches = ways.map(results => countMatches(results, wanted))
  const total = POLICIES.length

  return (
    <>
      <p className="question-count" role="status">
        Country {country}: the {PARTIES[winner].name} wins. Its results match what most people want on{' '}
        <strong>{matches[0]} of {total}</strong> policies. Leaving each policy to those who care matches on{' '}
        <strong>{matches[2]} of {total}</strong>.
      </p>

      <table className="results-table">
        <caption>Three ways to decide</caption>
        <Headings first="What we count" rest={WAYS} />
        <tbody>
          <Row name="Results that match what most people want" cells={matches.map(count => `${count} of ${total}`)} />
          {voted > 0 && (
            <Row name="Your votes that went your way" cells={ways.map(results => `${countMatches(results, votes)} of ${voted}`)} />
          )}
          <Row name="Choices each person makes" cells={[1, total, `${averageChoices.toFixed(1)} on average`]} />
        </tbody>
      </table>
      <p className="results-note">
        Everyone voting on everything always scores {total} out of {total}, because that is how we measure what most people want.
        The cost is that everyone has to make {total} choices.
      </p>

      <fieldset className="keenness">
        <legend>Are the people who care like everyone else?</legend>
        <p>On every policy, one side is this much more likely to vote than the other:</p>
        <div className="choices">
          {SETTINGS.map(setting => (
            <label key={setting} className="choice">
              <input type="radio" name="ratio" value={setting} checked={ratio === setting} onChange={() => onRatio(setting)} />
              <span>{TIMES[setting]}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <table className="results-table policy-table">
        <caption>Every policy, each way</caption>
        <Headings first="Policy" rest={['Most people want', 'By party', 'Everyone', 'Those who care']} />
        <tbody>
          {POLICIES.map((policy, i) => (
            <Row key={policy} name={policy} cells={[
              yesNo(wanted[i]),
              ...ways.map(results => (results[i] === wanted[i]
                ? yesNo(results[i])
                : <strong key="differs" className="differs">{yesNo(results[i])}<span> (against most people)</span></strong>)),
            ]} />
          ))}
        </tbody>
      </table>

      <table className="results-table">
        <caption>Every setting, averaged over 200 countries</caption>
        <Headings first="How much likelier one side is to vote" rest={['By party', 'Only those who care']} />
        <tbody>
          {AVERAGES.map(({ ratio: setting, party, caring }) => (
            <Row key={setting} name={TIMES[setting]} cells={[party, caring].map(average => `${average.toFixed(1)} of ${total}`)} />
          ))}
        </tbody>
      </table>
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

      <div className="map-actions">
        <button type="button" className="vote-button" onClick={onAnotherCountry}>Try another country</button>
        <button type="button" className="question-back" onClick={onChangeVotes}>Change my votes</button>
        <Link className="question-back" to="/future-proofing-governance">Read the idea behind this</Link>
      </div>
    </>
  )
}

export default CountryResults
