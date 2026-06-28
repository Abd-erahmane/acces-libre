const router = require('express').Router();
const { sql } = require('../data/db');
const { v4: uuidv4 } = require('uuid');

router.get('/history', async (req, res) => {
  try {
    const rows = await sql`SELECT id, text, lang, date FROM tts_history ORDER BY date ASC`;
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/history', async (req, res) => {
  try {
    const { text, lang } = req.body;
    if (!text) return res.status(400).json({ error: 'text requis' });
    const entry = { id: uuidv4(), text, lang: lang || 'fr', date: new Date().toISOString() };
    await sql`INSERT INTO tts_history (id, text, lang, date) VALUES (${entry.id}, ${entry.text}, ${entry.lang}, ${entry.date})`;
    res.status(201).json(entry);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
