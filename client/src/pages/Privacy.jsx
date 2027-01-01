import ContentSection from '../components/ContentSection'

const Email = () => <a href="mailto:futureproof@strangelabs.io">futureproof@strangelabs.io</a>

function Privacy() {
  return (
    <div className="main-container">
      <ContentSection className="content-section legal">
        <h1>Privacy and company details</h1>

        <h2>Who runs this site</h2>
        <p>Futureproof is run by STRANGE LABS COMPUTERS LTD, a company registered in England and Wales, number 13846296.
          Its registered office is 7 Albert Road, Shipley, England, BD18 4NR.
          It decides how your personal data is used here, which makes it the data controller. You can write to <Email />.</p>

        <h2>If you join the waitlist</h2>
        <p>We collect your email address, and use it only to send you news about Futureproof.
          We rely on your consent, which you give by joining. Joining is optional, and the rest of the site works without it.</p>
        <p>The form is handled by <a href="https://formspree.io/legal/privacy-policy/">Formspree</a>, which passes your address to us.
          It stores data in the United States, and relies on standard contractual clauses to protect data sent there.</p>
        <p>We keep your address until you ask us to remove it, or until the waitlist closes. To leave at any time, email us.</p>

        <h2>When you visit</h2>
        <p>We set no cookies and use no analytics. Two other companies receive your IP address when a page loads:{' '}
          <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub</a>, which hosts the site and logs addresses for security,
          and <a href="https://policies.google.com/privacy">Google</a>, which supplies the font.</p>

        <h2>Your rights</h2>
        <p>You can ask for a copy of your data, or ask us to correct it, delete it, limit how we use it, or send it to you in a form you can reuse.
          You can also withdraw your consent at any time. Email us to do any of these.</p>
        <p>If you are unhappy with how we handle your data, please tell us.
          You can also complain to the <a href="https://ico.org.uk/make-a-complaint/">Information Commissioner&apos;s Office</a>.</p>
      </ContentSection>
    </div>
  )
}

export default Privacy
