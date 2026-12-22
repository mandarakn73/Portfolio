import { useState } from 'react'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'
import SendIcon from '@mui/icons-material/SendOutlined'
import { profile } from '../data/portfolioData.js'

// The form name and field names must match the hidden form in index.html.
const FORM_NAME = 'contact'
const empty = { name: '', email: '', subject: '', message: '', 'bot-field': '' }

function validate({ name, email, message }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Enter your name (at least 2 characters).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Enter an email address like name@example.com.'
  if (message.trim().length < 10) errors.message = 'Write a message of at least 10 characters.'
  return errors
}

export default function ContactForm() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const handleChange = ({ target: { name, value } }) => {
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }))
    if (status !== 'sending') setStatus('idle')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      event.target.elements[firstInvalid].focus()
      return
    }
    setStatus('sending')
    try {
      // The local dev server cannot receive Netlify submissions.
      if (import.meta.env.DEV) throw new Error('Netlify Forms only works on the deployed site')
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ 'form-name': FORM_NAME, ...values }).toString(),
      })
      if (!response.ok) throw new Error(`Request failed: ${response.status}`)
      setValues(empty)
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  const field = (name, label, extra = {}) => (
    <TextField
      name={name}
      label={label}
      value={values[name]}
      onChange={handleChange}
      error={Boolean(errors[name])}
      helperText={errors[name]}
      fullWidth
      {...extra}
    />
  )

  return (
    <Box component="form" name={FORM_NAME} method="POST" onSubmit={handleSubmit} noValidate sx={{ display: 'grid', gap: 2 }}>
      <input type="hidden" name="form-name" value={FORM_NAME} />
      {/* Honeypot: hidden from people, filled in by spam bots. */}
      <Box sx={{ display: 'none' }}>
        <label>
          Leave this empty <input name="bot-field" value={values['bot-field']} onChange={handleChange} tabIndex={-1} autoComplete="off" />
        </label>
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2, alignItems: 'start' }}>
        {field('name', 'Name', { required: true, autoComplete: 'name' })}
        {field('email', 'Email', { required: true, type: 'email', autoComplete: 'email' })}
      </Box>
      {field('subject', 'Subject (optional)')}
      {field('message', 'Message', { required: true, multiline: true, minRows: 5 })}
      <Button type="submit" variant="contained" size="large" endIcon={<SendIcon />} loading={status === 'sending'} sx={{ justifySelf: 'start' }}>
        Send message
      </Button>
      <Box aria-live="polite">
        {status === 'sent' && <Alert severity="success">Message sent. Thank you for getting in touch.</Alert>}
        {status === 'failed' && (
          <Alert severity="error">
            Your message was not sent. Try again, or email {profile.email} directly.
          </Alert>
        )}
      </Box>
    </Box>
  )
}
