import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import ModelPage from './pages/ModelPage'
import Build from './pages/Build'
import About from './pages/About'
import Contact from './pages/Contact'

const titles: Record<string, string> = {
  '/': 'Absolute Pace — Hand Crafted Supercars, Gold Coast Australia',
  '/pace-427': 'PACE 427 — Aluminium-chassis 427SC roadster | Absolute Pace',
  '/pace-gt': 'PACE GT — Aluminium-chassis Le Mans coupe | Absolute Pace',
  '/pace-skeleton': 'PACE Skeleton — V8 exoskeleton clubman | Absolute Pace',
  '/build': 'Build stages & ICV registration | Absolute Pace',
  '/about': 'About the workshop | Absolute Pace',
  '/contact': 'Contact | Absolute Pace',
}

function ScrollAndTitle() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.title = titles[pathname] ?? titles['/']
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollAndTitle />
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pace-427" element={<ModelPage slug="pace-427" />} />
          <Route path="/pace-gt" element={<ModelPage slug="pace-gt" />} />
          <Route path="/pace-skeleton" element={<ModelPage slug="pace-skeleton" />} />
          <Route path="/build" element={<Build />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
