import { useState } from 'react'
import { Link } from 'react-router-dom'
import ChangingText from '../components/ChangingText'
import ContentSection from '../components/ContentSection'
import DemoItem from '../components/DemoItem'
import KeennessSlider from '../components/KeennessSlider'
import ReformLoop from '../components/ReformLoop'
import VoterCrowd from '../components/VoterCrowd'
import { COUNTRY, POLICY } from '../components/scenes/crowdSteps'
import { POLICIES } from '../data/tarrow'
import '../styles/home.css'

const PROBLEMS = [
  ['We vote for a whole bundle of policies, whether we agree with all of them or not.', 'Composition over inheritance', '/composition-over-inheritance'],
  ['We wait years to change our minds.', 'Continuous integration and delivery', '/continuous-integration-and-delivery'],
  ['We decide on rhetoric, when we could decide on evidence.', 'Data driven decisions', '/data-driven-decisions'],
]

function Home() {
  const [ratio, setRatio] = useState(1)

  return (
    <div className="main-container home">
      <div className="text-container">
        <ChangingText />
        <span className="proof">proof</span>
      </div>
      <div className="tagline">Removing ego from decision making</div>

      <ContentSection>
        <p>We are involved in a battle with truth, data and our attention. In a world of bot-created content, targeted feeds,
          crafted narratives and media echo-chambers, how can we, as a society, better evaluate information to
          make decisions that improve our collective wellbeing?</p>
      </ContentSection>

      <ContentSection>
        <h2 id="problem">The problem</h2>
        <ol className="problems" aria-labelledby="problem">
          {PROBLEMS.map(([problem, reform, path]) => (
            <li key={path}>
              <strong>{problem}</strong>
              <Link to={path}>{reform}</Link>
            </li>
          ))}
        </ol>
      </ContentSection>

      <ContentSection>
        <h2>The idea</h2>
        <p>Three changes to how we govern, borrowed from how software is made. Together they work as a loop:</p>
        <ReformLoop />
        <div className="article-links">
          <Link className="link-button" to="/future-proofing-governance">Read the whole idea</Link>
        </div>
      </ContentSection>

      <section className="home-crowd">
        <h2>Try it</h2>
        <p>What happens when only the people who care turn up? Here are a thousand invented people, deciding one policy.</p>
        <h3>{POLICIES[POLICY]}?</h3>
        <VoterCrowd country={COUNTRY} policy={POLICY} ratio={ratio} />
        <KeennessSlider ratio={ratio} keenerSide={COUNTRY.keenerSide[POLICY]} onChange={setRatio} />
        <div className="article-links">
          <Link className="link-button" to="/composition-over-inheritance">See how this works</Link>
        </div>
      </section>

      <ContentSection>
        <h2>What it asks of us</h2>
        <p>Every decision carries the weight of our biases, beliefs, and ego. And the stories told to us carry the
          weight of someone else's. We can&apos;t strip all that away.
          But what if we could learn to notice it, in ourselves and in the stories we're told?</p>
        <div className="demo-items">
          <DemoItem
            title="Narrative Shift"
            description="One set of facts, told from different political positions. Nothing is made up, so what changed?"
            link="/narrative-shift"
          />
          <DemoItem
            title="Decision Explorer"
            description="Follow the questions behind a single vote, and see how far down they go before you feel ready to decide."
            link="/decision-explorer"
          />
        </div>
      </ContentSection>

      <ContentSection>
        <h2>What we haven&apos;t solved</h2>
        <p><strong>Lobbying.</strong> Voting on single policies gives people with money a new place to spend it.</p>
        <p><strong>Keen is not the same as informed.</strong> The people who care most about a policy may not know the most about it.</p>
      </ContentSection>

      <ContentSection>
        <h2>Join in</h2>
        <p style={{ textAlign: 'center' }}><strong>Understanding reality shouldn't be a privilege - it should be our shared foundation.</strong></p>
        <form action="https://formspree.io/f/mqaajbwj" method="POST" className="signup-form">
          <input type="email" name="email" placeholder="Enter your email" required className="email-input" />
          <button type="submit" className="cta-button">Join the waitlist</button>
        </form>
        <p className="waitlist">We use your email only to send you news about Futureproof. <Link to="/privacy">How we handle it</Link></p>
      </ContentSection>
    </div>
  )
}

export default Home
