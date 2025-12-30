import { useState } from 'react'
import emailjs from '@emailjs/browser'

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', msg: '' })
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID'
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID'
    const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY'
    try {
      if ([SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY].some((v) => v.startsWith('YOUR_'))) {
        setStatus('Configure EmailJS keys in .env to enable sending.')
        return
      }
      setSending(true)
      setStatus('Sending...')
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          to_email: 'massnacreator1322@gmail.com',
          from_name: formData.name || 'Visitor',
          from_email: formData.email || '-',
          message: formData.msg || '-',
        },
        { publicKey: PUBLIC_KEY },
      )
      setStatus(`Thank you, ${formData.name}! Your message has been sent.`)
      setFormData({ name: '', email: '', msg: '' })
    } catch {
      setStatus('Failed to send message. Please try again later.')
    }
    setSending(false)
  }

  return (
    <div className="page-container" style={{ display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: 560 }}>
        <h2>Contact Us</h2>
        <form onSubmit={handleSubmit} className="contact-form">
          <input
            type="text"
            placeholder="Your Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
          <textarea
            placeholder="Your Message"
            value={formData.msg}
            onChange={(e) => setFormData({ ...formData, msg: e.target.value })}
            required
          ></textarea>
          <button type="submit" className="btn" disabled={sending}>{sending ? 'Sending...' : 'Send Message'}</button>
        </form>
        {status && <div className="order-status">{status}</div>}
        <div style={{ marginTop: '1rem', background: '#0b253a', border: '1px solid #1f2937', borderRadius: 8, padding: '0.75rem', textAlign: 'center' }}>
          <div><strong>Company Email:</strong> <a href="mailto:massnacreator1322@gmail.com">massnacreator1322@gmail.com</a></div>
        </div>
      </div>
    </div>
  ) 
}

export default Contact
