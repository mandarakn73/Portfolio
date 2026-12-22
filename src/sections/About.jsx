import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Section from '../components/Section.jsx'
import ChipList from '../components/ChipList.jsx'
import { about } from '../data/portfolioData.js'

export default function About() {
  return (
    <Section id="about" title="About me">
      <Box sx={{ display: 'grid', gap: 3 }}>
        <Box sx={{ maxWidth: 620 }}>
          {about.summary.map((text) => (
            <Typography key={text} sx={{ mb: 2 }}>{text}</Typography>
          ))}
        </Box>
        <Card>
          <CardContent sx={{ p: 3, '&:last-child': { pb: 3 } }}>
            <Typography variant="h4" component="h3" sx={{ mb: 2 }}>Career interests</Typography>
            <ChipList items={about.interests} label="Career interests" color="primary" />
            <Typography variant="h4" component="h3" sx={{ mt: 3, mb: 1 }}>Objective</Typography>
            <Typography sx={{ color: 'text.secondary' }}>{about.objective}</Typography>
          </CardContent>
        </Card>
      </Box>
    </Section>
  )
}
