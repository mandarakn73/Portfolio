import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Section from '../components/Section.jsx'
import Timeline from '../components/Timeline.jsx'
import ChipList from '../components/ChipList.jsx'
import { education } from '../data/portfolioData.js'

export default function Education() {
  const entries = education.map((item) => ({
    key: item.degree,
    period: item.period,
    title: item.degree,
    subtitle: item.institution,
    content: (
      <Box>
        <Typography sx={{ fontWeight: 700 }}>{item.score}</Typography>
        {item.coursework && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="body2" sx={{ mb: 1, color: 'text.secondary' }}>Relevant coursework</Typography>
            <ChipList items={item.coursework} label="Relevant coursework" />
          </Box>
        )}
      </Box>
    ),
  }))
  return (
    <Section id="education" title="Education">
      <Timeline entries={entries} />
    </Section>
  )
}
