import { useRef, useState } from 'react'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Container from '@mui/material/Container'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import Drawer from '@mui/material/Drawer'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import Link from '@mui/material/Link'
import { alpha } from '@mui/material/styles'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'
import DarkIcon from '@mui/icons-material/DarkModeOutlined'
import LightIcon from '@mui/icons-material/LightModeOutlined'
import SoundOnIcon from '@mui/icons-material/VolumeUpOutlined'
import SoundOffIcon from '@mui/icons-material/VolumeOffOutlined'
import ResumeButton from './ResumeButton.jsx'
import useActiveSection from './useActiveSection.js'
import { profile } from '../data/portfolioData.js'

const items = [
  ['home', 'Home'],
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['education', 'Education'],
  ['contact', 'Contact'],
]
const ids = items.map(([id]) => id)

export default function Navbar({ mode, onToggleMode, soundOn, onToggleSound }) {
  const [open, setOpen] = useState(false)
  const target = useRef(null)
  const active = useActiveSection(ids)

  // On mobile, scroll only after the drawer has closed and released the page scroll lock.
  const chooseFromDrawer = (event, id) => {
    event.preventDefault()
    target.current = id
    setOpen(false)
  }
  const scrollToTarget = () => {
    const id = target.current
    if (!id) return
    target.current = null
    document.getElementById(id)?.scrollIntoView()
    window.history.pushState(null, '', `#${id}`)
  }

  return (
    <AppBar
      position="sticky"
      color="transparent"
      elevation={0}
      sx={{ borderBottom: 1, borderColor: 'divider', backdropFilter: 'blur(12px)', bgcolor: (t) => alpha(t.palette.background.default, 0.86) }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 0.5, minHeight: 64 }}>
          <Link href="#home" underline="none" color="text.primary" variant="h4" sx={{ mr: 'auto', whiteSpace: 'nowrap' }}>
            {profile.name}
          </Link>
          <Box component="nav" aria-label="Main" sx={{ display: { xs: 'none', lg: 'flex' } }}>
            {items.map(([id, label]) => (
              <Button
                key={id}
                href={`#${id}`}
                aria-current={active === id ? 'location' : undefined}
                sx={{ color: active === id ? 'primary.main' : 'text.secondary', px: 1.5, minWidth: 0 }}
              >
                {label}
              </Button>
            ))}
          </Box>
          <IconButton onClick={onToggleSound} aria-label={soundOn ? 'Turn sound off' : 'Turn sound on'} color="inherit">
            {soundOn ? <SoundOnIcon /> : <SoundOffIcon />}
          </IconButton>
          <IconButton onClick={onToggleMode} aria-label={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`} color="inherit">
            {mode === 'light' ? <DarkIcon /> : <LightIcon />}
          </IconButton>
          <ResumeButton variant="outlined" sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>Resume</ResumeButton>
          <IconButton onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} color="inherit" sx={{ display: { lg: 'none' } }}>
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)} slotProps={{ transition: { onExited: scrollToTarget } }}>
        <Box component="nav" aria-label="Mobile" sx={{ width: 260, p: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <IconButton onClick={() => setOpen(false)} aria-label="Close menu"><CloseIcon /></IconButton>
          </Box>
          <List>
            {items.map(([id, label]) => (
              <ListItemButton key={id} component="a" href={`#${id}`} selected={active === id} onClick={(e) => chooseFromDrawer(e, id)} sx={{ borderRadius: 2 }}>
                <ListItemText primary={label} />
              </ListItemButton>
            ))}
          </List>
          <ResumeButton variant="contained" fullWidth onClick={() => setOpen(false)}>Resume</ResumeButton>
        </Box>
      </Drawer>
    </AppBar>
  )
}
