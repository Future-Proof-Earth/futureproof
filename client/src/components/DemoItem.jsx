import { Link } from 'react-router-dom'

const DemoItem = ({ title, description, link }) => (
  <div className="demo-item">
    <div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
    <Link to={link} className="link-button">Try Demo</Link>
  </div>
)

export default DemoItem
