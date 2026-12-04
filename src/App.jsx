import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import MissionVision from './pages/MissionVision'
import OurJourney from './pages/OurJourney'
import PastoralTeam from './pages/PastoralTeam'
import Ministries from './pages/Ministries'
import Departments from './pages/Departments'
import SermonsPage from './pages/SermonsPage'
import EventsPage from './pages/EventsPage'
import GalleryPage from './pages/GalleryPage'
import PrayerGiving from './pages/PrayerGiving'

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/our-journey" element={<OurJourney />} />
        <Route path="/pastoral-team" element={<PastoralTeam />} />
        <Route path="/mission-vision" element={<MissionVision />} />
        <Route path="/ministries" element={<Ministries />} />
        <Route path="/departments" element={<Departments />} />
        <Route path="/sermons" element={<SermonsPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/prayer-giving" element={<PrayerGiving />} />
      </Routes>
    </div>
  )
}

export default App
