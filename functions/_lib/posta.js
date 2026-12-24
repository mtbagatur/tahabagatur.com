// Sends one e-mail. Order: Cloudflare Email Service binding (env.EMAIL) if bound; else Zoho SMTP over a
// Workers TCP socket if SMTP_HOST is set; else, only when POSTA_SAHTE=1 (local tests), the message is
// written to the log and nothing is sent. Otherwise it throws: a sign-up never "succeeds" silently.
import { connect } from 'cloudflare:sockets';

const GONDEREN = { email: 'taha@tahabagatur.com', name: 'Taha Bagatur' };

export async function gonder(env, { to, subject, text, headers = {} }) {
  const from = env.GONDEREN || GONDEREN.email;
  if (env.EMAIL) {
    await env.EMAIL.send({ from: { email: from, name: GONDEREN.name }, to, subject, text, headers });
    return 'email-service';
  }
  if (env.SMTP_HOST) {
    await smtp(env, { from, to, subject, text, headers });
    return 'smtp';
  }
  if (env.POSTA_SAHTE === '1') {
    console.log('POSTA_SAHTE ' + JSON.stringify({ from, to, subject, text, headers }));
    return 'sahte';
  }
  throw new Error('no way to send e-mail: bind EMAIL, or set SMTP_HOST/SMTP_KULLANICI/SMTP_SIFRE');
}

// Minimal SMTP client: implicit TLS on 465 (Zoho: smtp.zoho.eu), AUTH LOGIN, one recipient, UTF-8 text.
// SMTP_TLS=off is only for the local test server in scripts/abone-deneme.sh.
async function smtp(env, { from, to, subject, text, headers }) {
  const port = Number(env.SMTP_PORT || 465);
  const sock = connect({ hostname: env.SMTP_HOST, port }, { secureTransport: env.SMTP_TLS === 'off' ? 'off' : 'on', allowHalfOpen: false });
  const w = sock.writable.getWriter();
  const r = sock.readable.getReader();
  const te = new TextEncoder(), td = new TextDecoder();
  let tampon = '';
  async function cevap(beklenen) {
    for (;;) {
      const satirlar = tampon.split('\r\n');
      // A reply ends with a line "NNN text" (space after the code); "NNN-" lines continue it.
      const son = satirlar.findIndex((l) => /^\d{3} /.test(l));
      if (son !== -1) {
        const kod = Number(satirlar[son].slice(0, 3));
        tampon = satirlar.slice(son + 1).join('\r\n');
        if (!beklenen.includes(kod)) throw new Error(`SMTP ${kod}: ${satirlar[son].slice(4, 120)}`);
        return kod;
      }
      const { value, done } = await r.read();
      if (done) throw new Error('SMTP connection closed');
      tampon += td.decode(value, { stream: true });
    }
  }
  const yaz = (s) => w.write(te.encode(s + '\r\n'));
  const b64 = (s) => btoa(String.fromCharCode(...te.encode(s)));
  try {
    await cevap([220]);
    await yaz('EHLO tahabagatur.com'); await cevap([250]);
    await yaz('AUTH LOGIN'); await cevap([334]);
    await yaz(b64(env.SMTP_KULLANICI || from)); await cevap([334]);
    await yaz(b64(env.SMTP_SIFRE || '')); await cevap([235]);
    await yaz(`MAIL FROM:<${from}>`); await cevap([250]);
    await yaz(`RCPT TO:<${to}>`); await cevap([250, 251]);
    await yaz('DATA'); await cevap([354]);
    const basliklar = {
      From: `Taha Bagatur <${from}>`, To: `<${to}>`, Subject: `=?UTF-8?B?${b64(subject)}?=`,
      Date: new Date().toUTCString(), 'Message-ID': `<${crypto.randomUUID()}@tahabagatur.com>`,
      'MIME-Version': '1.0', 'Content-Type': 'text/plain; charset=UTF-8', 'Content-Transfer-Encoding': 'base64', ...headers,
    };
    const govde = b64(text).replace(/.{76}/g, '$&\r\n');
    const ham = Object.entries(basliklar).map(([k, v]) => `${k}: ${String(v).replace(/[\r\n]/g, ' ')}`).join('\r\n') + '\r\n\r\n' + govde + '\r\n.';
    await yaz(ham); await cevap([250]);
    await yaz('QUIT');
  } finally {
    try { await w.close(); } catch {}
    try { sock.close(); } catch {}
  }
}
