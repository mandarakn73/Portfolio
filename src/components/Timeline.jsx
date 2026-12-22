import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

/** Vertical timeline. Each entry: { key, period, title, subtitle, content } */
export default function Timeline({ entries }) {
  return (
    <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0 }}>
      {entries.map(({ key, period, title, subtitle, content }) => (
        <Box
          component="li"
          key={key}
          sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '150px 1fr' }, columnGap: 3 }}
        >
          <Typography sx={{ fontWeight: 700, color: 'primary.main', pl: { xs: 4, md: 0 }, textAlign: { md: 'right' } }}>
            {period}
          </Typography>
          <Box
            sx={{
              position: 'relative', pl: 4, pb: 5, borderLeft: 2, borderColor: 'divider',
              mt: { xs: -3, md: 0 }, pt: { xs: 3.5, md: 0 },
              '&::before': {
                content: '""', position: 'absolute', left: -8, top: 6, width: 14, height: 14, borderRadius: '50%',
                background: (t) => t.custom.gradient,
              },
            }}
          >
            <Typography variant="h4" component="h3">{title}</Typography>
            <Typography sx={{ color: 'text.secondary', mb: 1.5 }}>{subtitle}</Typography>
            {content}
          </Box>
        </Box>
      ))}
    </Box>
  )
}
