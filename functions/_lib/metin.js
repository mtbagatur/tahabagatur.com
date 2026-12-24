// Words of the list's pages and e-mails, EN and TR. Taha may rewrite any of them; keys stay.
export const M = {
  en: {
    tamamBaslik: 'Check your inbox',
    tamam: '<p>I have sent a confirmation link to the address you wrote. You are on the list once you open it and press the button. The link works for 48 hours.</p><p class="fine">Nothing arrived in a few minutes? Look in spam, or write to <a href="mailto:taha@tahabagatur.com">taha@tahabagatur.com</a>.</p>',
    hataBaslik: 'That did not work',
    adresHatali: '<p>That e-mail address does not look right. <a href="/#letter">Try again</a>.</p>',
    cokFazla: '<p>Too many tries from here in a short time. Please try again in an hour.</p>',
    gonderilemedi: '<p>The confirmation e-mail could not be sent just now. Please try again later, or write to <a href="mailto:taha@tahabagatur.com">taha@tahabagatur.com</a>.</p>',
    gecersizBaslik: 'This link does not work',
    gecersiz: '<p>It has expired or has already been used. You can <a href="/#letter">sign up again</a>.</p>',
    onayBaslik: 'One last step',
    onaySoru: (e) => `<p>Send the monthly letter to <b>${e}</b>?</p>`,
    onayDugme: 'Yes, add me',
    onaylandiBaslik: 'You are on the list',
    onaylandi: '<p>Thank you. The first letter comes in January 2027. Every letter carries a link to leave in one click.</p>',
    zatenBaslik: 'You are already on the list',
    zaten: '<p>Nothing more to do. The first letter comes in January 2027.</p>',
    cikBaslik: 'Leave the list',
    cikSoru: (e) => `<p>Stop sending the monthly letter to <b>${e}</b>? Your address is deleted at once.</p>`,
    cikDugme: 'Yes, remove me',
    ciktiBaslik: 'You have left the list',
    cikti: '<p>Your address has been deleted. You will not get the letter again unless you sign up again.</p>',
    postaKonu: 'Confirm: the monthly letter from Taha',
    posta: (ad, link) => `Hello${ad ? ' ' + ad : ''},

Someone, I hope you, asked for my monthly letter at this address.
To confirm, open this link within 48 hours and press the button:

${link}

If it was not you, ignore this e-mail. The address is deleted in 7 days.

Taha Bagatur
https://tahabagatur.com/
`,
  },
  tr: {
    tamamBaslik: 'Gelen kutuna bak',
    tamam: '<p>Yazdığın adrese bir onay bağlantısı gönderdim. Bağlantıyı açıp düğmeye bastığında listedesin. Bağlantı 48 saat geçerli.</p><p class="fine">Birkaç dakikada gelmediyse istenmeyen klasörüne bak ya da <a href="mailto:taha@tahabagatur.com">taha@tahabagatur.com</a> adresine yaz.</p>',
    hataBaslik: 'Olmadı',
    adresHatali: '<p>Bu e-posta adresi doğru görünmüyor. <a href="/tr/#letter">Yeniden dene</a>.</p>',
    cokFazla: '<p>Kısa sürede buradan çok fazla deneme oldu. Bir saat sonra yeniden dene.</p>',
    gonderilemedi: '<p>Onay e-postası şu an gönderilemedi. Biraz sonra yeniden dene ya da <a href="mailto:taha@tahabagatur.com">taha@tahabagatur.com</a> adresine yaz.</p>',
    gecersizBaslik: 'Bu bağlantı çalışmıyor',
    gecersiz: '<p>Süresi dolmuş ya da daha önce kullanılmış. <a href="/tr/#letter">Yeniden kaydolabilirsin</a>.</p>',
    onayBaslik: 'Son bir adım',
    onaySoru: (e) => `<p>Aylık mektup <b>${e}</b> adresine gelsin mi?</p>`,
    onayDugme: 'Evet, ekle',
    onaylandiBaslik: 'Listedesin',
    onaylandi: '<p>Teşekkürler. İlk mektup Ocak 2027’de gelir. Her mektupta tek tıkla çıkma bağlantısı var.</p>',
    zatenBaslik: 'Zaten listedesin',
    zaten: '<p>Yapacak başka bir şey yok. İlk mektup Ocak 2027’de gelir.</p>',
    cikBaslik: 'Listeden çık',
    cikSoru: (e) => `<p>Aylık mektup <b>${e}</b> adresine artık gelmesin mi? Adresin hemen silinir.</p>`,
    cikDugme: 'Evet, çıkar',
    ciktiBaslik: 'Listeden çıktın',
    cikti: '<p>Adresin silindi. Yeniden kaydolmadıkça mektup gelmez.</p>',
    postaKonu: 'Onay: Taha’dan aylık mektup',
    posta: (ad, link) => `Merhaba${ad ? ' ' + ad : ''},

Biri, umarım sensin, bu adrese aylık mektubumu istedi.
Onaylamak için 48 saat içinde şu bağlantıyı aç ve düğmeye bas:

${link}

Sen değilsen bu e-postayı yok say. Adres 7 gün içinde silinir.

Taha Bağatur
https://tahabagatur.com/tr/
`,
  },
};
