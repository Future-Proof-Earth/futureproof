import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="nav-container">
      <Link to="/" className="nav-logo">Futureproof</Link>
      <div className="nav-demo-container">
        <Link to="/future-proofing-governance" className="nav-demo-button">The idea</Link>
        <Link to="/tools" className="nav-demo-button">Tools</Link>
        <Link to="/vision" className="nav-demo-button">Vision</Link>
      </div>
    </nav>
  )
}

export default Navbar