const router = require('express').Router();
const { sql } = require('../data/db');
const { v4: uuidv4 } = require('uuid');

router.get('/', async (req, res) => {
  try {
    const rows = await sql`SELECT id, message, time, sound, created_at FROM alerts ORDER BY created_at ASC`;
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
  try {
    const { message, time, sound } = req.body;
    if (!message || !time) return res.status(400).json({ error: 'message et time requis' });
    const alert = { id: uuidv4(), message, time, sound: sound || 'default', createdAt: new Date().toISOString() };
    await sql`INSERT INTO alerts (id, message, time, sound, created_at) VALUES (${alert.id}, ${alert.message}, ${alert.time}, ${alert.sound}, ${alert.createdAt})`;
    res.status(201).json(alert);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await sql`DELETE FROM alerts WHERE id = ${id}`;
    if (result.count === 0) return res.status(404).json({ error: 'Alerte non trouvée' });
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
