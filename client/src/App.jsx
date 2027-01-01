import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import NarrativeShift from './pages/NarrativeShift'
import DecisionExplorer from './pages/DecisionExplorer'
import VoteByPolicy from './pages/VoteByPolicy'
import Vision from './pages/Vision'
import FutureProofingGovernance from './pages/FutureProofingGovernance'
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
        <Route path="/vision" element={<Vision />} />
        <Route path="/future-proofing-governance" element={<FutureProofingGovernance />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App