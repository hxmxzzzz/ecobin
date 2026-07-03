import Cursor from './components/Cursor.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import ProblemSection from './components/ProblemSection.jsx'
import SolutionTimeline from './components/SolutionTimeline.jsx'
import Features from './components/Features.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import TargetUsers from './components/TargetUsers.jsx'
import Dashboard from './components/Dashboard.jsx'
import RouteMap from './components/RouteMap.jsx'
import Benefits from './components/Benefits.jsx'
import FutureEnhancements from './components/FutureEnhancements.jsx'
import Gallery from './components/Gallery.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="relative font-body">
      <div className="bg-scene" />
      <div className="bg-grid" />
      <Cursor />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <ProblemSection />
        <SolutionTimeline />
        <Features />
        <HowItWorks />
        <TargetUsers />
        <Dashboard />
        <RouteMap />
        <Benefits />
        <FutureEnhancements />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
