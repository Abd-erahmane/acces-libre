const router = require('express').Router();
const upload = require('../middleware/upload');
const Tesseract = require('tesseract.js');
const path = require('path');

router.post('/extract', upload.single('image'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Image requise' });

  let worker;
  try {
    /* En local : utilise les fichiers .traineddata du projet.
       Sur Vercel : télécharge depuis le CDN Tesseract automatiquement. */
    const workerOpts = { logger: () => {} };
    if (!process.env.VERCEL) {
      workerOpts.cachePath = path.join(__dirname, '..', '..');
    }

    worker = await Tesseract.createWorker(['fra', 'ara', 'eng'], 1, workerOpts);
    await worker.setParameters({
      tessedit_pageseg_mode: Tesseract.PSM.AUTO,
      preserve_interword_spaces: '1',
    });

    const { data: { text, confidence } } = await worker.recognize(req.file.buffer);
    const cleaned = text.replace(/\f/g, '').trim();
    res.json({ text: cleaned, confidence: Math.round(confidence) });
  } catch (err) {
    res.status(500).json({ error: 'Échec OCR', detail: err.message });
  } finally {
    if (worker) await worker.terminate().catch(() => {});
  }
});

module.exports = router;
