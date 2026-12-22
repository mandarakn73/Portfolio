import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Section from '../components/Section.jsx'
import Timeline from '../components/Timeline.jsx'
import { experience } from '../data/portfolioData.js'

export default function Experience() {
  const entries = experience.map((job) => ({
    key: job.role,
    period: job.period,
    title: job.role,
    subtitle: job.organisation,
    content: (
      <Box component="ul" sx={{ pl: 2.5, m: 0, maxWidth: 720 }}>
        {job.points.map((point) => (
          <Typography component="li" key={point} sx={{ mb: 0.75 }}>{point}</Typography>
        ))}
      </Box>
    ),
  }))
  return (
    <Section id="experience" title="Experience and internships">
      <Timeline entries={entries} />
    </Section>
  )
}
