import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import VerifiedIcon from '@mui/icons-material/WorkspacePremiumOutlined'
import TrophyIcon from '@mui/icons-material/EmojiEventsOutlined'
import Section from '../components/Section.jsx'
import { certifications, achievements } from '../data/portfolioData.js'

function IconList({ heading, Icon, items }) {
  return (
    <Box>
      <Typography variant="h3" sx={{ mb: 2 }}>{heading}</Typography>
      <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
        {items.map(({ title, detail }) => (
          <Box component="li" key={title} sx={{ display: 'flex', gap: 2, py: 2, borderTop: 1, borderColor: 'divider' }}>
            <Icon color="primary" aria-hidden="true" />
            <Box>
              <Typography sx={{ fontWeight: 600, lineHeight: 1.4 }}>{title}</Typography>
              {detail && <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.25 }}>{detail}</Typography>}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  )
}

export default function Certifications() {
  return (
    <Section id="certifications" title="Certifications and achievements">
      <Box sx={{ display: 'grid', gap: 5 }}>
        <IconList heading="Certifications" Icon={VerifiedIcon} items={certifications.map((c) => ({ title: c.name, detail: c.issuer }))} />
        <IconList heading="Achievements and participation" Icon={TrophyIcon} items={achievements} />
      </Box>
    </Section>
  )
}
