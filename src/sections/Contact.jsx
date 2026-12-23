import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Link from '@mui/material/Link'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Section from '../components/Section.jsx'
import SocialLinks from '../components/SocialLinks.jsx'
import ContactForm from '../components/ContactForm.jsx'
import { profile } from '../data/portfolioData.js'

export default function Contact() {
  return (
    <Section id="contact" title="Contact" intro="Send a message about an opportunity, a project or a question.">
      <Box sx={{ display: 'grid', gap: 4 }}>
        <Box>
          <Typography variant="h4" component="h3">Email</Typography>
          <Link href={`mailto:${profile.email}`} sx={{ display: 'inline-block', mb: 3, overflowWrap: 'anywhere' }}>{profile.email}</Link>
          <Typography variant="h4" component="h3">Location</Typography>
          <Typography sx={{ mb: 3 }}>{profile.location}</Typography>
          <SocialLinks showWhatsApp />
        </Box>
        <Card>
          <CardContent sx={{ p: { xs: 2.5, sm: 4 } }}>
            <ContactForm />
          </CardContent>
        </Card>
      </Box>
    </Section>
  )
}
