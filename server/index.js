import express from 'express'
import { appendFile } from 'node:fs/promises'

const app = express()
const PORT = process.env.PORT || 3001

app.use(express.json({ limit: '10kb' }))

// Allow the deployed front end to call this API (set CLIENT_ORIGIN in production)
app.use((req, res, next) => {
  res.set('Access-Control-Allow-Origin', process.env.CLIENT_ORIGIN || '*')
  res.set('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') return res.sendStatus(204)
  next()
})

app.get('/api/health', (req, res) => res.json({ ok: true }))

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body || {}
  const clean = (v) => (typeof v === 'string' ? v.trim() : '')
  const data = { name: clean(name), email: clean(email), message: clean(message) }

  if (!data.name || !data.email || !data.message) {
    return res.status(400).json({ error: 'Please fill in your name, email and message.' })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return res.status(400).json({ error: 'Enter a valid email address.' })
  }
  if (data.message.length > 2000) {
    return res.status(400).json({ error: 'Keep your message under 2000 characters.' })
  }

  try {
    await appendFile('messages.jsonl', JSON.stringify({ ...data, at: new Date().toISOString() }) + '\n')
    res.json({ ok: true })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Could not save your message. Try again later.' })
  }
})

app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`))
