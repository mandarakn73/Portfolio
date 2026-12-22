import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import ArrowUpIcon from '@mui/icons-material/KeyboardArrowUp'
import SocialLinks from './SocialLinks.jsx'
import { profile } from '../data/portfolioData.js'

export default function Footer() {
  return (
    <Box component="footer" sx={{ borderTop: 1, borderColor: 'divider', py: 4 }}>
      <Container maxWidth="lg" sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2, alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </Typography>
        <SocialLinks />
        <Button href="#home" startIcon={<ArrowUpIcon />}>Back to top</Button>
      </Container>
    </Box>
  )
}
