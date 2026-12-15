import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Projects from './pages/Projects'
import ExperiencePage from './pages/ExperiencePage'
import Highlights from './pages/Highlights'
import Community from './pages/Community'
import Certifications from './pages/Certifications'
import TechStack from './pages/TechStack'
import Events from './pages/Events'
import CaseStudy from './pages/CaseStudy'
import PhotoBoxes from './pages/PhotoBoxes'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="projects" element={<Projects />} />
        <Route path="experience" element={<ExperiencePage />} />
        <Route path="highlights" element={<Highlights />} />
        <Route path="community" element={<Community />} />
        <Route path="certifications" element={<Certifications />} />
        <Route path="tech-stack" element={<TechStack />} />
        <Route path="events" element={<Events />} />
        <Route path="photo-boxes" element={<PhotoBoxes />} />
        <Route path="keepr" element={<CaseStudy />} />
        <Route path="work/:slug" element={<CaseStudy />} />
        <Route path="*" element={<CaseStudy />} />
      </Route>
    </Routes>
  )
}
