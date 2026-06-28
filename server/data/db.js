const { neon } = require('@neondatabase/serverless');

const sql = neon(process.env.DATABASE_URL);

/* Crée les tables si elles n'existent pas (idempotent) */
async function initDb() {
  await sql`
    CREATE TABLE IF NOT EXISTS tts_history (
      id TEXT PRIMARY KEY,
      text TEXT NOT NULL,
      lang TEXT DEFAULT 'fr',
      date TEXT NOT NULL
    )`;
  await sql`
    CREATE TABLE IF NOT EXISTS stt_entries (
      id TEXT PRIMARY KEY,
      text TEXT NOT NULL,
      lang TEXT DEFAULT 'fr',
      date TEXT NOT NULL
    )`;
  await sql`
    CREATE TABLE IF NOT EXISTS alerts (
      id TEXT PRIMARY KEY,
      message TEXT NOT NULL,
      time TEXT NOT NULL,
      sound TEXT DEFAULT 'default',
      created_at TEXT NOT NULL
    )`;
  await sql`
    CREATE TABLE IF NOT EXISTS pictograms (
      id TEXT PRIMARY KEY,
      label JSONB NOT NULL,
      src TEXT NOT NULL,
      category TEXT DEFAULT 'custom'
    )`;
  await sql`
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      data JSONB NOT NULL
    )`;
}

const DEFAULT_PICTOGRAMS = [
  { id: '1',  label: { fr: 'Manger',    ar: 'أكل',    en: 'Eat'    }, category: 'actions',   src: '/assets/pictograms/eat.svg'    },
  { id: '2',  label: { fr: 'Boire',     ar: 'شرب',    en: 'Drink'  }, category: 'actions',   src: '/assets/pictograms/drink.svg'  },
  { id: '3',  label: { fr: 'Dormir',    ar: 'نوم',    en: 'Sleep'  }, category: 'actions',   src: '/assets/pictograms/sleep.svg'  },
  { id: '4',  label: { fr: 'Aide',      ar: 'مساعدة', en: 'Help'   }, category: 'actions',   src: '/assets/pictograms/help.svg'   },
  { id: '5',  label: { fr: 'Oui',       ar: 'نعم',    en: 'Yes'    }, category: 'responses', src: '/assets/pictograms/yes.svg'    },
  { id: '6',  label: { fr: 'Non',       ar: 'لا',     en: 'No'     }, category: 'responses', src: '/assets/pictograms/no.svg'     },
  { id: '7',  label: { fr: 'Heureux',   ar: 'سعيد',   en: 'Happy'  }, category: 'emotions',  src: '/assets/pictograms/happy.svg'  },
  { id: '8',  label: { fr: 'Triste',    ar: 'حزين',   en: 'Sad'    }, category: 'emotions',  src: '/assets/pictograms/sad.svg'    },
  { id: '9',  label: { fr: 'Douleur',   ar: 'ألم',    en: 'Pain'   }, category: 'health',    src: '/assets/pictograms/pain.svg'   },
  { id: '10', label: { fr: 'Médecin',   ar: 'طبيب',   en: 'Doctor' }, category: 'health',    src: '/assets/pictograms/doctor.svg' },
  { id: '11', label: { fr: 'Maison',    ar: 'منزل',   en: 'Home'   }, category: 'places',    src: '/assets/pictograms/home.svg'   },
  { id: '12', label: { fr: 'Toilettes', ar: 'مرحاض',  en: 'Toilet' }, category: 'places',    src: '/assets/pictograms/toilet.svg' },
];

const DEFAULT_SETTINGS = {
  profile:  { fontSize: 16, theme: 'dark', lang: 'fr' },
  visual:   { colorFilter: 'none', darkMode: true },
  keyboard: { keySize: 48, keyColor: '#6C63FF' },
};

module.exports = { sql, initDb, DEFAULT_PICTOGRAMS, DEFAULT_SETTINGS };
