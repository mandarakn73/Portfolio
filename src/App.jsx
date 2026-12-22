import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import Box from '@mui/material/Box'
import { getTheme } from './theme/theme.js'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Intro from './components/Intro.jsx'
import useSound from './components/useSound.js'
import useActiveSection from './components/useActiveSection.js'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Skills from './sections/Skills.jsx'
import Projects from './sections/Projects.jsx'
import Experience from './sections/Experience.jsx'
import Education from './sections/Education.jsx'
import Certifications from './sections/Certifications.jsx'
import Contact from './sections/Contact.jsx'

// Loaded separately so the text appears before the 3D library arrives.
const ParticleStage = lazy(() => import('./components/ParticleStage.jsx'))

const sectionIds = ['home', 'about', 'skills', 'projects', 'experience', 'education', 'certifications', 'contact']

function seenIntro() {
  try {
    return sessionStorage.getItem('intro-seen') === 'yes'
  } catch {
    return false
  }
}

function getInitialMode() {
  try {
    const saved = localStorage.getItem('color-mode')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // Storage can be blocked; fall back to the system setting.
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function App() {
  const [mode, setMode] = useState(getInitialMode)
  const theme = useMemo(() => getTheme(mode), [mode])

  const [introOpen, setIntroOpen] = useState(() => !seenIntro())
  const active = useActiveSection(sectionIds)
  const { enabled: soundOn, toggle: toggleSound, chime } = useSound()

  useEffect(() => {
    if (soundOn) chime(sectionIds.indexOf(active))
  }, [active, soundOn, chime])

  const start = (withSound) => {
    toggleSound(withSound)
    setIntroOpen(false)
    try {
      sessionStorage.setItem('intro-seen', 'yes')
    } catch {
      // The intro will simply show again next time.
    }
  }

  useEffect(() => {
    document.documentElement.style.colorScheme = mode
  }, [mode])

  const toggleMode = () => {
    const next = mode === 'light' ? 'dark' : 'light'
    setMode(next)
    try {
      localStorage.setItem('color-mode', next)
    } catch {
      // The choice simply will not be remembered.
    }
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        component="a"
        href="#main"
        sx={{
          position: 'fixed', left: 16, top: -80, zIndex: 2000, px: 2, py: 1, borderRadius: 1,
          bgcolor: 'background.paper', color: 'text.primary', '&:focus': { top: 12 },
        }}
      >
        Skip to content
      </Box>
      <Intro open={introOpen} onStart={start} />
      <Suspense fallback={null}>
        <ParticleStage active={active} />
      </Suspense>
      <Navbar mode={mode} onToggleMode={toggleMode} soundOn={soundOn} onToggleSound={() => toggleSound(!soundOn)} />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </ThemeProvider>
  )
}
