const router = require('express').Router();
const { sql, DEFAULT_SETTINGS } = require('../data/db');

async function getSetting(key) {
  const rows = await sql`SELECT data FROM settings WHERE key = ${key}`;
  return rows.length ? rows[0].data : DEFAULT_SETTINGS[key];
}

async function upsertSetting(key, updates) {
  const current = await getSetting(key);
  const merged = Object.assign({}, current, updates);
  await sql`INSERT INTO settings (key, data) VALUES (${key}, ${JSON.stringify(merged)})
            ON CONFLICT (key) DO UPDATE SET data = EXCLUDED.data`;
  return merged;
}

router.get('/profile', async (req, res) => {
  try { res.json(await getSetting('profile')); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/profile', async (req, res) => {
  try {
    const allowed = ['fontSize', 'theme', 'lang'];
    const updates = {};
    allowed.forEach(k => { if (req.body[k] !== undefined) updates[k] = req.body[k]; });
    res.json(await upsertSetting('profile', updates));
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get('/visual', async (req, res) => {
  try { res.json(await getSetting('visual')); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/visual', async (req, res) => {
  try {
    const allowed = ['colorFilter', 'darkMode'];
    const updates = {};
    allowed.forEach(k => { if (req.body[k] !== undefined) updates[k] = req.body[k]; });
    res.json(await upsertSetting('visual', updates));
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get('/keyboard', async (req, res) => {
  try { res.json(await getSetting('keyboard')); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/keyboard', async (req, res) => {
  try {
    const allowed = ['keySize', 'keyColor'];
    const updates = {};
    allowed.forEach(k => { if (req.body[k] !== undefined) updates[k] = req.body[k]; });
    res.json(await upsertSetting('keyboard', updates));
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
