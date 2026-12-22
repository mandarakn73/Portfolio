import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'
import Section from '../components/Section.jsx'
import HoverCard from '../components/HoverCard.jsx'
import ChipList from '../components/ChipList.jsx'
import { skills } from '../data/portfolioData.js'

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      {/* Columns let cards keep their natural height, so short lists leave no empty space. */}
      <Box sx={{ columnCount: { xs: 1, sm: 2 }, columnGap: 3 }}>
        {skills.map(({ category, items }) => (
          <Box key={category} sx={{ breakInside: 'avoid', pb: 3 }}>
            <HoverCard sx={{ height: 'auto' }}>
              <CardContent sx={{ p: 3, '&:last-child': { pb: 3 } }}>
                <Typography variant="h4" component="h3" sx={{ mb: 2 }}>{category}</Typography>
                <ChipList items={items} label={category} />
              </CardContent>
            </HoverCard>
          </Box>
        ))}
      </Box>
    </Section>
  )
}
