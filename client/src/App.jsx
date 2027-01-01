import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import NarrativeShift from './pages/NarrativeShift'
import DecisionExplorer from './pages/DecisionExplorer'
import VoteByPolicy from './pages/VoteByPolicy'
import Tools from './pages/Tools'
import Vision from './pages/Vision'
import FutureProofingGovernance from './pages/FutureProofingGovernance'
import Composition from './pages/Composition'
import ContinuousDelivery from './pages/ContinuousDelivery'
import DataDriven from './pages/DataDriven'
import Privacy from './pages/Privacy'
import NotFound from './pages/NotFound'
import Footer from './components/Footer'
import ScrollToTop from './utils/ScrollToTop';
import PageTitle from './utils/PageTitle'
import './styles/App.css'

function App() {
  return (
    <Router>
      <Navbar />
      <ScrollToTop />
      <PageTitle />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/narrative-shift" element={<NarrativeShift />} />
        <Route path="/decision-explorer" element={<DecisionExplorer />} />
        <Route path="/vote-by-policy" element={<VoteByPolicy />} />
        <Route path="/tools" element={<Tools />} />
        <Route path="/vision" element={<Vision />} />
        <Route path="/future-proofing-governance" element={<FutureProofingGovernance />} />
        <Route path="/composition-over-inheritance" element={<Composition />} />
        <Route path="/continuous-integration-and-delivery" element={<ContinuousDelivery />} />
        <Route path="/data-driven-decisions" element={<DataDriven />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App