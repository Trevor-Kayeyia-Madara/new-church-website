import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import MissionVision from './pages/MissionVision'
import OurJourney from './pages/OurJourney'
import PastoralTeam from './pages/PastoralTeam'
import Ministries from './pages/Ministries'

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/our-journey" element={<OurJourney />} />
        <Route path="/pastoral-team" element={<PastoralTeam />} />
        <Route path="/mission-vision" element={<MissionVision />} />
        <Route path="/ministries" element={<Ministries />} />
      </Routes>
    </div>
  )
}

export default App
