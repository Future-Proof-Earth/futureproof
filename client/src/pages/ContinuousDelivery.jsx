import { Link } from 'react-router-dom'
import ContentSection from '../components/ContentSection'
import ContinuousScene from '../components/scenes/ContinuousScene'

function ContinuousDelivery() {
  return (
    <article>
      <div className="main-container">
        <ContentSection>
          <h2>Continuous integration and delivery</h2>
          <p className="article-lead">Make small changes often, and test each one.</p>
          <h3>Governance could be more adaptive</h3><br />
          <p>Two plus decades ago, before the advent of ubiquitous, fast, and global internet, software distribution relied on physical media. 
              Programmers would release the latest versions of their software on disks, which were then sent to distributors. 
              These distributors would either sell the disks directly to consumers or fulfil mail orders. 
              Once the consumers received the disks, they would install and use the software, often identifying bugs that had eluded the testing phase. 
              Concurrently, new technologies and ideas would emerge, which the development team might want to incorporate into their software.</p>
          <p>Upon release, the development team would immediately commence work on the next version, addressing bugs, enhancing features, and improving the user experience. 
              This iterative process would span approximately a year, culminating in a new release. 
              The updated version would then be distributed via the next batch of disks, and the cycle would begin anew with fresh bugs, features, and challenges.</p>
          <p>This traditional approach is now considered outdated. Updates, fixes, and upgrades are delivered over the internet as soon as they are ready, 
              embodying an agile and responsive methodology. This approach allows for immediate bug fixes and rapid deployment, obviating the need to wait for the next annual release.</p>
          <p>Amazon releases new code into production around 100,000 times per day using this approach, this is a different world to releasing new code (on disks) every year.</p>
          <p>Our system of government parallels this outdated model of software development. 
              Governments promise to address issues identified during previous administrations and propose new initiatives. 
              Campaigns promote these promises, akin to software advertisements. Elections determine the ruling party, 
              which operates within a monolithic structure where voters must accept the entire party platform. 
              Once in office, new problems and requirements emerge, driven by internal system failures and by external, often unforeseen events, such as pandemics. 
              The electorate must then wait until the next election cycle to address these issues and vote for further changes.</p>
          <p>In modern software development, the rapid and agile delivery of updates is facilitated by a process known as Continuous Integration (CI). 
              CI involves the ongoing integration of updates into the software and complete testing when any update is made.
              Its partner, Continuous Delivery (CD), releases each change in small steps, as soon as it is ready and approved. Together they are known as CI/CD.
              This is enabled by advancements in technology. This raises the question: what if we applied the principles of CI/CD to politics? 
              Integration would mean checking a new policy against everything already in place, and delivery would mean bringing it in a step at a time, once people have voted for it.
              How would continuous, incremental updates to governance look in practice? Could an adaptive system like this defend against long-term goal disruption 
              (such as during administration changes), while also reacting better to unexpected external events such as wars or pandemics?</p>
        </ContentSection>
      </div>

      <ContinuousScene />

      <div className="main-container is-continued">
        <ContentSection>
          <div className="article-links">
            <Link className="link-button" to="/data-driven-decisions">Next: Data driven decisions</Link>
          </div>
        </ContentSection>
      </div>
    </article>
  )
}

export default ContinuousDelivery
