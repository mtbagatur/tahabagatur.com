#!/usr/bin/env python3
"""Send the monthly letter to confirmed subscribers only. DRY RUN unless --gonder is given.

  python3 scripts/mektup-gonder.py --konu-en "…" --konu-tr "…" --en mektup-en.txt --tr mektup-tr.txt [--gonder]

Subscribers come from Cloudflare D1 (`npx wrangler d1 execute abone --remote --json`), or, for a local
test, straight from a SQLite file (--yerel-sqlite). Each letter goes to one person (no shared To/BCC),
in the language they signed up with, and carries a one-click unsubscribe link in the text and in the
List-Unsubscribe / List-Unsubscribe-Post headers (RFC 8058).

Secrets come from the environment only, never from files in this repo:
  MEKTUP_HMAC   the same value as the HMAC_ANAHTARI secret of the Pages project (signs the leave links)
  SMTP_SIFRE    Zoho app password for taha@tahabagatur.com (only with --gonder)
Optional: SMTP_HOST (smtp.zoho.eu), SMTP_PORT (465), SMTP_KULLANICI (taha@tahabagatur.com), SITE_URL.
"""
import argparse, base64, hashlib, hmac, json, os, smtplib, sqlite3, ssl, subprocess, sys, time
from email.message import EmailMessage
from email import policy

# Long headers stay on one line (SMTP allows 998): folding would RFC 2047-encode the List-Unsubscribe URL,
# and mail apps could no longer read it.
POLITIKA = policy.SMTP.clone(max_line_length=998)
from email.utils import formataddr, make_msgid, formatdate

def b64u(b: bytes) -> str:
    return base64.urlsafe_b64encode(b).decode().rstrip("=")

def cik_jetonu(anahtar: str, kimlik: str, dil: str) -> str:
    # Same format as functions/_lib/ortak.js jetonYap: b64u(JSON) + "." + b64u(HMAC-SHA256(that part)).
    # It names the subscription (random id), not the address.
    govde = b64u(json.dumps({"t": "cik", "k": kimlik, "d": dil}, separators=(",", ":")).encode())
    return govde + "." + b64u(hmac.new(anahtar.encode(), govde.encode(), hashlib.sha256).digest())

ALANLAR = ("kimlik", "email", "ad", "dil")
SORGU = "SELECT kimlik, email, ad, dil FROM abone WHERE durum = 'onayli' ORDER BY id"

def d1(a, sorgu, parametre=None):
    if a.yerel_sqlite:
        con = sqlite3.connect(f"file:{a.yerel_sqlite}?mode=ro", uri=True)
        return [dict(zip(ALANLAR, r)) for r in con.execute(sorgu, parametre or ())]
    if parametre:  # wrangler takes no bound parameters; ids are UUIDs, checked before they get here
        assert all(len(x) == 36 and set(x) <= set("0123456789abcdef-") for x in parametre)
        sorgu = sorgu.replace("?", "'%s'") % tuple(parametre)
    # The child gets no secrets: only what npx and wrangler need (PATH, HOME, Cloudflare login).
    env = {k: v for k, v in os.environ.items() if k in ("PATH", "HOME", "USER", "LANG", "CLOUDFLARE_ACCOUNT_ID", "CLOUDFLARE_API_TOKEN", "XDG_CONFIG_HOME")}
    out = subprocess.run(["npx", "wrangler", "d1", "execute", a.veritabani, "--remote", "--json", "--command", sorgu],
                         check=True, capture_output=True, text=True, env=env).stdout
    return json.loads(out)[0]["results"]

def maske(e: str) -> str:
    ad, _, alan = e.partition("@")
    return (ad[:1] + "…@" + alan) if alan else "…"

def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter, allow_abbrev=False)
    p.add_argument("--konu-en", required=True); p.add_argument("--konu-tr", required=True)
    p.add_argument("--en", required=True, help="plain-text letter, English"); p.add_argument("--tr", required=True, help="plain-text letter, Turkish")
    p.add_argument("--gonder", action="store_true", help="really send (default: dry run, nothing leaves)")
    p.add_argument("--veritabani", default="abone"); p.add_argument("--yerel-sqlite", help="read subscribers from a local SQLite file")
    p.add_argument("--ara", type=float, default=2.0, help="seconds between two letters")
    p.add_argument("--kayit", help="file of subscription ids already sent this letter (default: next to the English text)")
    a = p.parse_args()

    liste = d1(a, SORGU)
    if not liste:
        print("Gönderilecek kimse yok (onaylı abone 0). Çıkılıyor.")
        return 0
    anahtar = os.environ.get("MEKTUP_HMAC", "")
    if len(anahtar) < 32:
        sys.exit("MEKTUP_HMAC ortam değişkeni yok ya da 32 karakterden kısa (Pages HMAC_ANAHTARI ile aynı olmalı).")
    site = os.environ.get("SITE_URL", "https://tahabagatur.com").rstrip("/")
    metin = {"en": open(a.en, encoding="utf-8").read().strip(), "tr": open(a.tr, encoding="utf-8").read().strip()}
    konu = {"en": a.konu_en, "tr": a.konu_tr}
    ayak = {"en": "You get this letter because you signed up at tahabagatur.com. To leave in one click:",
            "tr": "Bu mektubu tahabagatur.com’da kaydolduğun için alıyorsun. Tek tıkla çıkmak için:"}
    gonderen = os.environ.get("SMTP_KULLANICI", "taha@tahabagatur.com")

    def ileti(email, kimlik, dil):
        cik = f"{site}/api/cik?j={cik_jetonu(anahtar, kimlik, dil)}"
        m = EmailMessage(policy=POLITIKA)
        m["From"] = formataddr(("Taha Bagatur", gonderen)); m["To"] = email; m["Subject"] = konu[dil]
        m["Date"] = formatdate(localtime=False); m["Message-ID"] = make_msgid(domain="tahabagatur.com")
        m["List-Unsubscribe"] = f"<{cik}>"; m["List-Unsubscribe-Post"] = "List-Unsubscribe=One-Click"
        m.set_content(f"{metin[dil]}\n\n--\n{ayak[dil]}\n{cik}\n")
        return m

    print(f"Onaylı abone: {len(liste)} (en: {sum(1 for x in liste if x['dil'] != 'tr')}, tr: {sum(1 for x in liste if x['dil'] == 'tr')})")
    if not a.gonder:
        # The sample uses a made-up reader, so no real address or working leave link reaches the screen.
        ornek = ileti("okur@example.invalid", "00000000-0000-0000-0000-000000000000", liste[0]["dil"] if liste[0]["dil"] == "tr" else "en")
        print("KURU ÇALIŞTIRMA: hiçbir şey gönderilmedi. Örnek ileti (uydurma okur):\n")
        print(ornek.as_string()[:1500])
        print("\nGerçekten göndermek için --gonder ekle.")
        return 0

    # A restarted run skips whoever already got this letter.
    kayit = a.kayit or os.path.join(os.path.dirname(os.path.abspath(a.en)), "gonderildi-" + hashlib.sha256((a.konu_en + a.konu_tr).encode()).hexdigest()[:12] + ".txt")
    gitti = set(open(kayit).read().split()) if os.path.exists(kayit) else set()

    sifre = os.environ.get("SMTP_SIFRE")
    if not sifre:
        sys.exit("SMTP_SIFRE ortam değişkeni yok.")
    host, port = os.environ.get("SMTP_HOST", "smtp.zoho.eu"), int(os.environ.get("SMTP_PORT", "465"))
    tamam = hata = 0
    with smtplib.SMTP_SSL(host, port, context=ssl.create_default_context()) as s:
        s.login(gonderen, sifre)
        for ab in liste:
            if ab["kimlik"] in gitti:
                continue
            # Still on the list? Someone may have left while the letters were going out.
            if not d1(a, "SELECT kimlik, email, ad, dil FROM abone WHERE durum = 'onayli' AND kimlik = ?", (ab["kimlik"],)):
                continue
            dil = "tr" if ab["dil"] == "tr" else "en"
            try:
                s.send_message(ileti(ab["email"], ab["kimlik"], dil)); tamam += 1
                with open(kayit, "a") as k: k.write(ab["kimlik"] + "\n")
                print("gönderildi:", maske(ab["email"]))
            except smtplib.SMTPException as e:
                hata += 1; print("HATA:", maske(ab["email"]), type(e).__name__)
            time.sleep(a.ara)
    print(f"Bitti: {tamam} gönderildi, {hata} hata.")
    return 1 if hata else 0

if __name__ == "__main__":
    sys.exit(main())
