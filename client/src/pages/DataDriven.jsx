import { Link } from 'react-router-dom'
import ContentSection from '../components/ContentSection'
import DataDrivenScene from '../components/scenes/DataDrivenScene'

function DataDriven() {
  return (
    <article>
      <div className="main-container">
        <ContentSection>
          <h2>Data driven decisions</h2>
          <p className="article-lead">Test ideas against evidence before voting on them.</p>
          <h3>Policy and law ideas could be tested and backed up with real evidence</h3><br />
          <p>Building on the principles of <a href="https://en.wikipedia.org/wiki/Agile_software_development" target="_blank">Agile</a>, I introduced the concept of Biomimetic Driven Development (BDD) during a presentation at a hackathon. 
              While Agile facilitates swift software development, BDD enhances the software's ability to adapt to its environment. 
              This methodology integrates the core practices of Agile to minimise errors and expedite decision-making. 
              However, it goes further by grounding all decisions in empirical data.</p>
          <p>In BDD, visionary conjectures about user needs are minimised. Instead, the development process prioritises features that are immediately demanded, 
              based on data collected from various sources. This approach is inherently test-driven: hypotheses are rigorously tested with real data, 
              and the outcomes are analysed to validate or refute the hypotheses. The software evolves in a manner analogous to natural processes, 
              though the "mutations" in code are deliberately guided by intelligent design to optimise the software's performance.</p>
          <p>Currently, political decision-making often relies heavily on rhetoric. Political campaigns are frequently driven by emotional responses and manipulated statistics, 
              as seen in events like Brexit. This reliance on emotional appeal and distorted data can obscure the truth and mislead the public.</p>
          <p>A transformative approach would involve grounding all legislative, policy, and civil proposals in real data. 
              Proposed changes would be tested using empirical methods, with results transparently presented to the public. 
              This would allow voters to make informed decisions based on accurate, comprehensible data, rather than emotive rhetoric.</p>
          <p>By adhering to the scientific method, policymakers could objectively assess the viability of their ideas. 
              If the results align with their goals, they could then present the data to the public in a transparent manner, fostering a more informed and rational decision-making process. 
              This shift towards full transparency and data-backed governance could mitigate the influence of manipulated statistics and emotional rhetoric, 
              promoting a more reality-based political discourse.</p>
        </ContentSection>
      </div>

      <DataDrivenScene />

      <div className="main-container is-continued">
        <ContentSection>
          <div className="article-links">
            <Link className="link-button" to="/future-proofing-governance">Back to the whole idea</Link>
          </div>
        </ContentSection>
      </div>
    </article>
  )
}

export default DataDriven
