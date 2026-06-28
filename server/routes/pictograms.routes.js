const router = require('express').Router();
const { sql, DEFAULT_PICTOGRAMS } = require('../data/db');
const { v4: uuidv4 } = require('uuid');

router.get('/', async (req, res) => {
  try {
    let rows = await sql`SELECT id, label, src, category FROM pictograms`;
    if (rows.length === 0) {
      for (const p of DEFAULT_PICTOGRAMS) {
        await sql`INSERT INTO pictograms (id, label, src, category) VALUES (${p.id}, ${JSON.stringify(p.label)}, ${p.src}, ${p.category}) ON CONFLICT (id) DO NOTHING`;
      }
      rows = DEFAULT_PICTOGRAMS;
    }
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
  try {
    const { label, src, category } = req.body;
    if (!label || !src) return res.status(400).json({ error: 'label et src requis' });
    const picto = { id: uuidv4(), label, src, category: category || 'custom' };
    await sql`INSERT INTO pictograms (id, label, src, category) VALUES (${picto.id}, ${JSON.stringify(picto.label)}, ${picto.src}, ${picto.category})`;
    res.status(201).json(picto);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
