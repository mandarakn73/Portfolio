import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'

export default function ChipList({ items, label, color = 'default' }) {
  return (
    <Box component="ul" aria-label={label} sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, p: 0, m: 0, listStyle: 'none' }}>
      {items.map((item) => (
        <li key={item}>
          <Chip label={item} color={color} variant="outlined" />
        </li>
      ))}
    </Box>
  )
}
