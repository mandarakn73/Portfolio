import { useState } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import Card from '@mui/material/Card'
import GitHubIcon from '@mui/icons-material/GitHub'
import LaunchIcon from '@mui/icons-material/Launch'
import Section from '../components/Section.jsx'
import ChipList from '../components/ChipList.jsx'
import { projects } from '../data/portfolioData.js'

export default function Projects() {
  const [index, setIndex] = useState(0)

  return (
    <Section id="projects" title="Projects" intro="Choose a project to see how it was built.">
      <Tabs
        value={index}
        onChange={(_, next) => setIndex(next)}
        variant="scrollable"
        allowScrollButtonsMobile
        aria-label="Projects"
        sx={{ mb: 2 }}
      >
        {projects.map((p, i) => (
          <Tab key={p.title} label={p.title} id={`project-tab-${i}`} aria-controls={`project-panel-${i}`} sx={{ fontSize: '1.25rem' }} />
        ))}
      </Tabs>
      {projects.map((p, i) => (
        <Box key={p.title} role="tabpanel" id={`project-panel-${i}`} aria-labelledby={`project-tab-${i}`} hidden={i !== index}>
          <Card sx={{ p: { xs: 3, md: 4 } }}>
            <Typography variant="h3">{p.subtitle}</Typography>
            <Typography sx={{ mt: 1.5, color: 'text.secondary' }}>{p.description}</Typography>
            <Box component="ul" sx={{ pl: 2.5 }}>
              {p.features.map((feature) => (
                <Typography component="li" key={feature} sx={{ mb: 0.5 }}>{feature}</Typography>
              ))}
            </Box>
            <ChipList items={p.stack} label={`${p.title} technology stack`} />
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mt: 3 }}>
              {p.github && (
                <Button href={p.github} target="_blank" rel="noopener noreferrer" variant="outlined" startIcon={<GitHubIcon />}>Code</Button>
              )}
              {p.demo && (
                <Button href={p.demo} target="_blank" rel="noopener noreferrer" variant="contained" startIcon={<LaunchIcon />}>{p.demoLabel || 'Live demo'}</Button>
              )}
            </Box>
          </Card>
        </Box>
      ))}
    </Section>
  )
}
