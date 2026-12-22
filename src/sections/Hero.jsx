import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Avatar from '@mui/material/Avatar'
import ResumeButton from '../components/ResumeButton.jsx'
import SocialLinks from '../components/SocialLinks.jsx'
import { profile } from '../data/portfolioData.js'

export default function Hero() {
  return (
    <Box component="section" id="home" aria-label="Introduction" sx={{ minHeight: 'calc(100svh - 64px)', scrollMarginTop: '64px', display: 'flex', alignItems: 'center', py: 6 }}>
      <Container maxWidth="lg">
        <Box sx={{ maxWidth: 640 }}>
          <Avatar
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            sx={{ width: { xs: 144, md: 176 }, height: { xs: 144, md: 176 }, bgcolor: '#fff', border: 4, borderColor: 'primary.main', mb: 3, '& img': { objectPosition: '45% top' } }}
          />
          <Typography variant="h1">{profile.name}</Typography>
          <Typography variant="h3" component="p" sx={{ mt: 2 }}>{profile.title}</Typography>
          <Typography sx={{ mt: 2, maxWidth: 520, color: 'text.secondary' }}>{profile.intro}</Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} useFlexGap sx={{ mt: 4, flexWrap: 'wrap' }}>
            <Button href="#projects" variant="contained" size="large">View Projects</Button>
            <ResumeButton variant="outlined" size="large" />
            <Button href="#contact" size="large">Contact Me</Button>
          </Stack>
          <Box sx={{ mt: 3 }}>
            <SocialLinks />
          </Box>
        </Box>
      </Container>
    </Box>
  )
}
