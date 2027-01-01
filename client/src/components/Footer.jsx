import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="footer">
      &copy; {new Date().getFullYear()} Strange Labs Computers Ltd, company number 13846296.{' '}
      <Link to="/privacy">Privacy and company details</Link>
    </footer>
  )
}

export default Footer
