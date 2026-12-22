import Card from '@mui/material/Card'

export default function HoverCard({ children, sx, ...props }) {
  return (
    <Card
      {...props}
      sx={[
        {
          height: '100%',
          transition: 'transform .2s ease, border-color .2s ease, box-shadow .2s ease',
          '&:hover, &:focus-within': {
            transform: 'translateY(-4px)',
            borderColor: 'primary.main',
            boxShadow: '0 16px 32px -20px rgba(111, 69, 42, .45)',
          },
        },
        sx,
      ]}
    >
      {children}
    </Card>
  )
}
