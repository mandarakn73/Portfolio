import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import Reveal from './Reveal.jsx'

/** One "scene" of the page. Text stays on the left so the 3D shape has room on the right. */
export default function Section({ id, title, intro, children }) {
  return (
    <Box
      component="section"
      id={id}
      aria-labelledby={`${id}-title`}
      sx={{ minHeight: '90svh', display: 'flex', alignItems: 'center', py: { xs: 8, md: 12 }, scrollMarginTop: '64px' }}
    >
      <Container maxWidth="lg">
        <Reveal>
          <Box sx={{ maxWidth: 680, p: { xs: 0, sm: 3 }, borderRadius: 4, bgcolor: (t) => alpha(t.palette.background.default, 0.82) }}>
            <Typography id={`${id}-title`} variant="h2">{title}</Typography>
            {intro && <Typography sx={{ mt: 1.5, color: 'text.secondary' }}>{intro}</Typography>}
            <Box sx={{ mt: 4 }}>{children}</Box>
          </Box>
        </Reveal>
      </Container>
    </Box>
  )
}
