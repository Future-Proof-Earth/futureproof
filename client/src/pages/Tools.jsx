import ContentSection from '../components/ContentSection'
import DemoItem from '../components/DemoItem'
import '../styles/home.css'

function Tools() {
  return (
    <div className="main-container">
      <ContentSection>
        <h2>Tools</h2>
        <p>Futureproof is building tools to expose bias and show the complexity behind seemingly simple choices in an effort to improve how we live in society.
          We show how the same facts can be told as very different stories. This
          shapes our understanding, and our understanding shapes our decisions.
          By better navigating this complex field, we hone what we give our attention and can live more fulfilling lives.</p>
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
          <DemoItem
            title="Vote by Policy"
            description="Vote only on what you care about in an invented country, and see when that works better than choosing a party, and when it doesn&apos;t."
            link="/vote-by-policy"
          />
        </div>
      </ContentSection>
    </div>
  )
}

export default Tools
