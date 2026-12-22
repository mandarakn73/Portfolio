import Button from '@mui/material/Button'
import DownloadIcon from '@mui/icons-material/FileDownloadOutlined'
import { profile } from '../data/portfolioData.js'

export default function ResumeButton({ children = 'Download Resume', ...props }) {
  if (!profile.resume) return null
  return (
    <Button href={profile.resume} download={profile.resumeFileName} startIcon={<DownloadIcon />} {...props}>
      {children}
    </Button>
  )
}
