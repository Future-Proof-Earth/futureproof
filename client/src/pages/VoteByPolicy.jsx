import { useEffect, useMemo, useRef, useState } from 'react'
import CountryResults from '../components/CountryResults'
import PartyCards from '../components/PartyCards'
import PolicyVotes from '../components/PolicyVotes'
import { COUNTRY, PARTIES, POLICIES } from '../data/tarrow'
import { addVisitor, buildPeople, byEveryone, byParty, byThoseWhoCare, SETTINGS, votersAt } from '../utils/electorate'
import '../styles/questions.css'
import '../styles/voting.css'

const HEADINGS = {
  votes: 'Vote on what you care about',
  party: 'Now pick a party',
  results: `What ${COUNTRY} decides`,
}

function decideEachWay(voters) {
  const { winner, results } = byParty(voters, PARTIES)
  const wanted = byEveryone(voters)
  const choices = voters.reduce((sum, { cares }) => sum + cares.filter(Boolean).length, 0)
  return { winner, wanted, ways: [results, wanted, byThoseWhoCare(voters)], averageChoices: choices / voters.length }
}

function VoteByPolicy() {
  const [step, setStep] = useState('votes')
  const [votes, setVotes] = useState(POLICIES.map(() => null))
  const [choice, setChoice] = useState(null) // a party's index, 'none', or null before choosing
  const [ratio, setRatio] = useState(SETTINGS[0])
  const [seed, setSeed] = useState(1)
  const heading = useRef(null)
  const shownStep = useRef(step)

  const country = useMemo(() => buildPeople({ parties: PARTIES, seed }), [seed])

  const outcome = useMemo(() => {
    if (step !== 'results') return null
    const visitor = { votes, party: choice === 'none' ? null : choice }
    return decideEachWay(addVisitor(votersAt(country, PARTIES, ratio), visitor))
  }, [step, votes, choice, country, ratio])

  useEffect(() => {
    if (shownStep.current === step) return
    shownStep.current = step
    heading.current.focus({ preventScroll: true })
    heading.current.scrollIntoView({ block: 'start' })
  }, [step])

  return (
    <div className="main-container vote-by-policy">
      <div className="demo-header">
        <h1 className="demo-title">Vote by Policy</h1>
        <p className="demo-description">
          What if you voted on the policies you care about, and left the rest to people who care about those?
        </p>
      </div>

      <section className="question-panel">
        <h2 className="question-current" ref={heading} tabIndex={-1}>{HEADINGS[step]}</h2>
        {step === 'votes' && (
          <>
            <p className="results-note">
              {COUNTRY} is an invented country with {POLICIES.length} decisions to make. Vote on as many as you like, or none.
            </p>
            <PolicyVotes votes={votes} onVote={(policy, vote) => setVotes(votes.map((old, i) => (i === policy ? vote : old)))} onNext={() => setStep('party')} />
          </>
        )}
        {step === 'party' && (
          <PartyCards votes={votes} choice={choice} onChoose={setChoice} onBack={() => setStep('votes')} onNext={() => setStep('results')} />
        )}
        {step === 'results' && (
          <CountryResults
            outcome={outcome} votes={votes} ratio={ratio} country={country} number={seed} onRatio={setRatio}
            onAnotherCountry={() => setSeed(seed + 1)} onChangeVotes={() => setStep('votes')}
          />
        )}
      </section>
    </div>
  )
}

export default VoteByPolicy
