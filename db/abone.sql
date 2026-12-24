-- Monthly letter list (Cloudflare D1). Apply once:
--   npx wrangler d1 execute abone --remote --file db/abone.sql
-- The functions also create these tables if they are missing, so a fresh database works on first use.
-- No IP address is stored here. Rate limits keep only a keyed hash of the IP, for at most one day (table sinir).

CREATE TABLE IF NOT EXISTS abone (
  id                 INTEGER PRIMARY KEY,
  kimlik             TEXT NOT NULL UNIQUE,          -- random id of this subscription; tokens carry it, not the address
  email              TEXT NOT NULL UNIQUE,          -- lower-cased
  ad                 TEXT,                          -- optional name, as written
  dil                TEXT NOT NULL CHECK (dil IN ('en','tr')),
  durum              TEXT NOT NULL CHECK (durum IN ('beklemede','onayli','cikti')),
  jeton_ozet         TEXT,                          -- SHA-256 of the current confirmation nonce; NULL once used
  olusturma          TEXT NOT NULL,                 -- ISO 8601, UTC
  onay_tarihi        TEXT,
  son_onay_epostasi  TEXT                           -- last confirmation e-mail sent (at most one per 24 h)
);
CREATE INDEX IF NOT EXISTS abone_durum ON abone (durum, olusturma);

-- Rate limit counters: key = HMAC(secret, kind + value + window). Rows older than a day are deleted.
CREATE TABLE IF NOT EXISTS sinir (
  anahtar  TEXT PRIMARY KEY,
  sayac    INTEGER NOT NULL,
  bitis    INTEGER NOT NULL                         -- unix seconds when the window ends
);
