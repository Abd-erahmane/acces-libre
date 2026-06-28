require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
const corsMiddleware = require('./middleware/cors');
const { initDb } = require('./data/db');

/* Crée les tables Neon au premier démarrage (idempotent) */
if (process.env.DATABASE_URL) {
  initDb().catch(err => console.error('initDb error:', err.message));
}

const app = express();

app.use(helmet({ contentSecurityPolicy: false }));
app.use(corsMiddleware);
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, '..', 'public')));

app.use('/api/tts',        require('./routes/tts.routes'));
app.use('/api/stt',        require('./routes/stt.routes'));
app.use('/api/ocr',        require('./routes/ocr.routes'));
app.use('/api/pictograms', require('./routes/pictograms.routes'));
app.use('/api/alerts',     require('./routes/alerts.routes'));
app.use('/api/settings',   require('./routes/settings.routes'));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

module.exports = app;
