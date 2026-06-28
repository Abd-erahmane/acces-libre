const router = require('express').Router();
const { sql } = require('../data/db');
const { v4: uuidv4 } = require('uuid');

router.get('/entries', async (req, res) => {
  try {
    const rows = await sql`SELECT id, text, lang, date FROM stt_entries ORDER BY date ASC`;
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/entries', async (req, res) => {
  try {
    const { text, lang } = req.body;
    if (!text) return res.status(400).json({ error: 'text requis' });
    const entry = { id: uuidv4(), text, lang: lang || 'fr', date: new Date().toISOString() };
    await sql`INSERT INTO stt_entries (id, text, lang, date) VALUES (${entry.id}, ${entry.text}, ${entry.lang}, ${entry.date})`;
    res.status(201).json(entry);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
