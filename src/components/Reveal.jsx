import { useEffect, useRef, useState } from 'react'
import Box from '@mui/material/Box'

/** Gently fades content in the first time it scrolls into view. */
export default function Reveal({ children }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    if (visible || !ref.current) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { rootMargin: '0px 0px -40px 0px' },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [visible])

  return (
    <Box
      ref={ref}
      sx={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(14px)', transition: 'opacity .5s ease, transform .5s ease' }}
    >
      {children}
    </Box>
  )
}
