import { useEffect, useState } from 'react'
import Dialog from '@mui/material/Dialog'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import LinearProgress from '@mui/material/LinearProgress'
import { profile } from '../data/portfolioData.js'

/** Opening screen: counts to 100, then lets the visitor choose sound on or off. */
export default function Intro({ open, onStart }) {
  const [count, setCount] = useState(0)
  const ready = count >= 100

  useEffect(() => {
    if (!open || ready) return undefined
    const timer = setTimeout(() => setCount((c) => Math.min(100, c + 4)), 45)
    return () => clearTimeout(timer)
  }, [open, ready, count])

  return (
    <Dialog fullScreen open={open} onClose={() => onStart(false)} aria-labelledby="intro-title" transitionDuration={500}>
      <Box sx={{ minHeight: '100%', display: 'grid', placeContent: 'center', justifyItems: 'center', gap: 3, p: 3, textAlign: 'center' }}>
        <Typography id="intro-title" variant="h2" component="h2">{profile.name}</Typography>
        <Typography variant="h1" component="p" aria-hidden="true" sx={{ color: 'primary.main', fontVariantNumeric: 'tabular-nums' }}>
          {String(count).padStart(3, '0')}
        </Typography>
        <LinearProgress variant="determinate" value={count} aria-label="Loading" sx={{ width: 220, borderRadius: 2 }} />
        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 1.5, visibility: ready ? 'visible' : 'hidden' }}>
          <Button variant="contained" size="large" onClick={() => onStart(true)}>Start with sound</Button>
          <Button variant="outlined" size="large" onClick={() => onStart(false)}>Start quietly</Button>
        </Box>
        <Button size="small" onClick={() => onStart(false)}>Skip intro</Button>
      </Box>
    </Dialog>
  )
}
