import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="main-container">
      <div className="demo-header">
        <h1 className="demo-title">Page not found</h1>
        <p className="demo-description">There is nothing at this address. It may have moved, or the link may be wrong.</p>
      </div>
      <Link to="/" className="link-button">Go to the home page</Link>
    </div>
  )
}

export default NotFound
