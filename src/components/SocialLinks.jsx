import Stack from '@mui/material/Stack'
import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import GitHubIcon from '@mui/icons-material/GitHub'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import EmailIcon from '@mui/icons-material/EmailOutlined'
import PhoneIcon from '@mui/icons-material/PhoneOutlined'
import { profile, social } from '../data/portfolioData.js'

export default function SocialLinks({ showWhatsApp = false }) {
  const links = [
    { label: 'GitHub', href: social.github, Icon: GitHubIcon },
    { label: 'LinkedIn', href: social.linkedin, Icon: LinkedInIcon },
    { label: 'Email', href: profile.email && `mailto:${profile.email}`, Icon: EmailIcon },
    { label: 'WhatsApp', href: showWhatsApp && social.whatsapp && `https://wa.me/${social.whatsapp}`, Icon: PhoneIcon },
  ].filter((link) => link.href)

  return (
    <Stack direction="row" spacing={1}>
      {links.map(({ label, href, Icon }) => (
        <Tooltip key={label} title={label}>
          <IconButton
            href={href}
            aria-label={label}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            sx={{ border: 1, borderColor: 'divider', color: 'text.primary' }}
          >
            <Icon />
          </IconButton>
        </Tooltip>
      ))}
    </Stack>
  )
}
