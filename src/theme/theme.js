import { createTheme, responsiveFontSizes } from '@mui/material/styles'

const display = "'Bricolage Grotesque Variable', 'Segoe UI', sans-serif"
const body = "'Figtree Variable', 'Segoe UI', sans-serif"

const tokens = {
  light: {
    primary: '#6F452A',
    secondary: '#8A5522',
    background: '#FBF7F2',
    paper: '#FFFDFA',
    band: '#F2E9DF',
    text: '#2B1B12',
    muted: '#6A5345',
    divider: '#E3D3C2',
    gradient: 'linear-gradient(115deg, #C8A27C 0%, #8B5A36 50%, #3E2418 100%)',
  },
  dark: {
    primary: '#E0B48C',
    secondary: '#D9A566',
    background: '#17100C',
    paper: '#231914',
    band: '#1D1410',
    text: '#F5ECE3',
    muted: '#CBB7A6',
    divider: '#45322A',
    gradient: 'linear-gradient(115deg, #F0D5B5 0%, #C58F62 50%, #8B5A36 100%)',
  },
}

export function getTheme(mode) {
  const c = tokens[mode]
  const theme = createTheme({
    palette: {
      mode,
      primary: { main: c.primary },
      secondary: { main: c.secondary },
      background: { default: c.background, paper: c.paper },
      text: { primary: c.text, secondary: c.muted },
      divider: c.divider,
    },
    custom: { band: c.band, gradient: c.gradient },
    shape: { borderRadius: 12 },
    typography: {
      fontFamily: body,
      h1: { fontFamily: display, fontWeight: 800, fontSize: '4.75rem', lineHeight: 1.02, letterSpacing: '-0.03em' },
      h2: { fontFamily: display, fontWeight: 700, fontSize: '2.75rem', lineHeight: 1.1, letterSpacing: '-0.02em' },
      h3: { fontFamily: display, fontWeight: 700, fontSize: '1.6rem', lineHeight: 1.2 },
      h4: { fontFamily: display, fontWeight: 600, fontSize: '1.2rem', lineHeight: 1.3 },
      body1: { fontSize: '1.0625rem', lineHeight: 1.7 },
      button: { textTransform: 'none', fontWeight: 600, fontSize: '0.975rem' },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: { scrollBehavior: 'smooth', backgroundColor: c.background },
          body: { backgroundColor: 'transparent' },
          ':focus-visible': { outline: `3px solid ${c.secondary}`, outlineOffset: 3 },
          '@media (prefers-reduced-motion: reduce)': {
            html: { scrollBehavior: 'auto' },
            '*, *::before, *::after': { transitionDuration: '0.01ms !important', animationDuration: '0.01ms !important' },
          },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: { root: { borderRadius: 999, paddingInline: 20 } },
      },
      MuiCard: {
        defaultProps: { variant: 'outlined' },
        styleOverrides: { root: { borderColor: c.divider, backgroundImage: 'none' } },
      },
      MuiChip: { styleOverrides: { root: { borderRadius: 8, fontWeight: 500, height: 'auto', minHeight: 32 }, label: { whiteSpace: 'normal' } } },
    },
  })
  return responsiveFontSizes(theme, { factor: 2.6 })
}
