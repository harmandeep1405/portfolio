import { useState } from 'react'
import { profile } from '../data.js'

const ENDPOINT = 'https://formspree.io/f/mljnnppw' 
const empty = { name: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [error, setError] = useState('')

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    setStatus('sending')
    setError('')
    try {
      const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(form),
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.errors?.[0]?.message || 'Could not send your message.')
      setForm(empty)
      setStatus('sent')
    } catch (err) {
      setError(err.message)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="contact">
      <h2>Let’s work together</h2>
      <p>I’m looking for a junior software engineer role. Send me a note and I’ll reply soon.</p>
      <form className="form" onSubmit={submit}>
        <label>Name<input name="name" value={form.name} onChange={change} required /></label>
        <label>Email<input name="email" type="email" value={form.email} onChange={change} required /></label>
        <label>Message<textarea name="message" rows="5" value={form.message} onChange={change} required /></label>
        <button className="btn" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        {status === 'sent' && <p className="msg" role="status">Message sent. Thanks!</p>}
        {status === 'error' && <p className="msg" role="alert">{error}</p>}
      </form>
      <div className="links">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <a href={profile.github}>GitHub</a>
        <a href={profile.linkedin}>LinkedIn</a>
      </div>
    </section>
  )
}
