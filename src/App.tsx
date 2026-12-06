import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { Fleet } from './components/sections/Fleet'
import { HowItWorks } from './components/sections/HowItWorks'
import { OpsPulse } from './components/sections/OpsPulse'
import { Trust } from './components/sections/Trust'
import { BusinessDrivers } from './components/sections/BusinessDrivers'
import { Faq } from './components/sections/Faq'
import { ThemeProvider } from './components/theme/ThemeProvider'
import { CursorGlow, ScrollProgress } from './components/ui/ScrollEffects'

function App() {
  return (
    <ThemeProvider>
      <ScrollProgress />
      <CursorGlow />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Fleet />
        <HowItWorks />
        <OpsPulse />
        <Trust />
        <BusinessDrivers />
        <Faq />
      </main>
      <Footer />
    </ThemeProvider>
  )
}

export default App
