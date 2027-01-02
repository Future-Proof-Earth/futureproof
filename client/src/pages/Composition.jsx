import { Link } from 'react-router-dom'
import ContentSection from '../components/ContentSection'
import CrowdScene from '../components/scenes/CrowdScene'
import PoliciesScene from '../components/scenes/PoliciesScene'

function Composition() {
  return (
    <article>
      <div className="main-container">
        <ContentSection>
          <h2>Composition over inheritance</h2>
          <p className="article-lead">Choose policies one by one, instead of taking a party&apos;s whole bundle.</p>
          <h3>People could be better represented</h3><br />
          <p>The traditional voting system often forces individuals to accept a bundle of policies from a single party, even if they do not fully endorse all of them. 
              This can be likened to the concept of inheritance in software development, where a subclass inherits characteristics from a parent class, 
              thereby limiting customisation.</p>
          <p>Ignoring any sort of strategic voting, I have witnessed voters generally employing one of three strategies when choosing a party, which I will describe as: 
              the personality view, the narrow view, or the utilitarian view. In the personality view, voters select a politician based on their personality, often influenced by religion, 
              family or media portrayal, which can be misleading as the public persona may not reflect the politician’s true policies or capabilities. 
              The narrow view involves focusing intensely on one issue and voting for the candidate who best represents their stance on that issue, while disregarding other policies. 
              The utilitarian view entails evaluating the total number of policies that align with their views across different parties and voting for the one with the greatest overall alignment. 
              Regardless of the method, voters must accept the entire party manifesto, leading to potential dissatisfaction with some of the policies they are compelled to endorse.</p>
          <p>An alternative approach would be to allow voters to compose their own personal manifesto, selecting policies or experts individually. 
              This method, akin to composition in software development, would enable voters to tailor their choices to reflect their specific interests and moral values, 
              offering flexibility and customisation. Individuals could support a diverse array of policies from different sources, creating a bespoke set of priorities.</p>
          <p>This approach would enable a more nuanced and precise expression of voter preferences, potentially leading to greater satisfaction and representation in governance.</p>
          <p>By adopting a compositional model, is it possible to create a more flexible and accurate system that better reflects individual voter interests and values?</p>
        </ContentSection>
      </div>

      <PoliciesScene />

      <div className="main-container is-continued">
        <ContentSection>
          <p>People vote because they care. Voting on policies would mean a lot more voting than a single vote for a whole bunch of them, so why would we?
              Well, we would want a voice on the things we care about, and we would want to defer to people who know more about the things we don&apos;t (or think we don&apos;t).
              If people care about the policies they vote on, it is likely they have &quot;done their research&quot;, whatever that research may be, and are better informed to vote.{' '}
              <Link to="/narrative-shift">Narrative Shift</Link> and <Link to="/decision-explorer">Decision Explorer</Link> show what that research is up against.</p>
          <p>If we skipped a vote on something we thought we didn&apos;t care about, and the result affected us badly, we would likely vote on it the next time.
              Everything is related: climate affects mining, mining affects taxes, and so on. So before long you would be voting on all the things you care about.
              And if everyone votes the way they believe is correct, the results should slowly move towards what most people want,
              as long as the people who turn up are like the people who don&apos;t.</p>
        </ContentSection>
      </div>

      <CrowdScene />

      <div className="main-container is-continued">
        <ContentSection>
          <div className="article-links">
            <Link className="link-button" to="/vote-by-policy">Try voting by policy</Link>
            <Link className="link-button" to="/continuous-integration-and-delivery">Next: Continuous integration and delivery</Link>
          </div>
        </ContentSection>
      </div>
    </article>
  )
}

export default Composition
