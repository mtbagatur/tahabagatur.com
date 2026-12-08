(function() {
  'use strict';

  // Bütün kullanıcı metinleri: HTML, tuval, rehber ve erişilebilir adlar.
  const I18N = {
  "tr": {
    "%{0}": "%{0}",
    "Seher": "Seher",
    "Uludağ Seheri": "Uludağ Seheri",
    "Gökdere Sisi": "Gökdere Sisi",
    "Uludağ Karı": "Uludağ Karı",
    "Bursa Baharı": "Bursa Baharı",
    "Yeşil Bursa Baharı": "Yeşil Bursa Baharı",
    "Siftah Taşı": "Siftah Taşı",
    "1. Kademe • Isınma": "1. Kademe • Isınma",
    "İlk taş; nefesi ve tutuşu ölçer": "İlk taş; nefesi ve tutuşu ölçer",
    "Sabır Taşı": "Sabır Taşı",
    "2. Kademe • Denge": "2. Kademe • Denge",
    "Tutuş çalışması; rüzgârla inatlaşmadan yayı tutmak": "Tutuş çalışması; rüzgârla inatlaşmadan yayı tutmak",
    "Sükûnet Taşı": "Sükûnet Taşı",
    "3. Kademe • Gökdere Rüzgârı": "3. Kademe • Gökdere Rüzgârı",
    "Gökdere esintisinde kalp, göz ve kiriş sükûneti": "Gökdere esintisinde kalp, göz ve kiriş sükûneti",
    "Odak Taşı": "Odak Taşı",
    "4. Kademe • Dar Hedef": "4. Kademe • Dar Hedef",
    "Dar hedefte acelesiz ve tereddütsüz nişan": "Dar hedefte acelesiz ve tereddütsüz nişan",
    "Zirve Taşı": "Zirve Taşı",
    "5. Kademe • Zirve": "5. Kademe • Zirve",
    "En uzak taş; sabahı ve rüzgârı tek nefeste okumak": "En uzak taş; sabahı ve rüzgârı tek nefeste okumak",
    "“Okçunun ilk hedefi, taştan önce kendi nefesinin sakinliğidir.”": "“Okçunun ilk hedefi, taştan önce kendi nefesinin sakinliğidir.”",
    "“Yay elde, nefes sakinleşince ok kendi yolunu bilir.”": "“Yay elde, nefes sakinleşince ok kendi yolunu bilir.”",
    "“Acele ok hedefe varmaz; sakin gerilen yay yolunu bulur.”": "“Acele ok hedefe varmaz; sakin gerilen yay yolunu bulur.”",
    "“Rüzgâra karşı durulmaz, rüzgârı okuyup nefesle ahenk kurulur.”": "“Rüzgâra karşı durulmaz, rüzgârı okuyup nefesle ahenk kurulur.”",
    "Ses Açık": "Ses Açık",
    "Sessiz": "Sessiz",
    "Ses Açık: sesi ve titreşimi kapat": "Ses Açık: sesi ve titreşimi kapat",
    "Sessiz: sesi ve titreşimi aç": "Sessiz: sesi ve titreşimi aç",
    ": sabah atmosferini değiştir": ": sabah atmosferini değiştir",
    "5/5 taş tamam!": "5/5 taş tamam!",
    "Tam isabet için at": "Tam isabet için at",
    "Hedef: {0} ({1} gez)": "Hedef: {0} ({1} gez)",
    "±{0} gez{1}": "±{0} gez{1}",
    " • ipucusuz": " • ipucusuz",
    "{0} / {1} Taş": "{0} / {1} Taş",
    "Ahenk x{0}": "Ahenk x{0}",
    "Sakin": "Sakin",
    "Sert Poyraz": "Sert Poyraz",
    "Sert Lodos": "Sert Lodos",
    "Poyraz": "Poyraz",
    "Lodos": "Lodos",
    "Doğu Hafif": "Doğu Hafif",
    "Batı Hafif": "Batı Hafif",
    "Nefes alınıyor... (0.0 / 4.0 sn) • {0}° açı": "Nefes alınıyor... (0.0 / 4.0 sn) • {0}° açı",
    "{0} (±{1} gez) • Terazi rüzgârsız mesafeyi verir, rüzgâr payını ekle!": "{0} (±{1} gez) • Terazi rüzgârsız mesafeyi verir, rüzgâr payını ekle!",
    "{0} (±{1} gez) • Hedef: {2} ({3} gez)": "{0} (±{1} gez) • Hedef: {2} ({3} gez)",
    "Yay indirildi • Hedef: {0} ({1} gez • ±{2} gez)": "Yay indirildi • Hedef: {0} ({1} gez • ±{2} gez)",
    "Hazır olduğunda basılı tut ve 4.0 sn sakin nefesle ger": "Hazır olduğunda basılı tut ve 4.0 sn sakin nefesle ger",
    "Nefes veriliyor... (4.0 sn)": "Nefes veriliyor... (4.0 sn)",
    "Ok {0}° açıyla Uludağ vadisinde süzülüyor": "Ok {0}° açıyla Uludağ vadisinde süzülüyor",
    "★ TAM İSABET • {0}!": "★ TAM İSABET • {0}!",
    "{0} vuruldu!": "{0} vuruldu!",
    "{0} gez (±{1} gez fark){2}": "{0} gez (±{1} gez fark){2}",
    " • Ahenk x{0}": " • Ahenk x{0}",
    "Yeni en iyi atışın! • {0} gez": "Yeni en iyi atışın! • {0} gez",
    "Okçu Defteri güncellendi": "Okçu Defteri güncellendi",
    "★ Tam isabet! ": "★ Tam isabet! ",
    "{0}{1} vuruldu ({2} gez • %{3} uyum)": "{0}{1} vuruldu ({2} gez • %{3} uyum)",
    "Yeni Hedef: {0} ({1} gez • ±{2} gez){3}": "Yeni Hedef: {0} ({1} gez • ±{2} gez){3}",
    " • Rüzgâr telafisine dikkat!": " • Rüzgâr telafisine dikkat!",
    "Beş nişan taşının tamamı vuruldu!": "Beş nişan taşının tamamı vuruldu!",
    "Yayı 4.3 sn'den fazla tutunca kol titredi; tam 4.0 sn'de bırak": "Yayı 4.3 sn'den fazla tutunca kol titredi; tam 4.0 sn'de bırak",
    "Erken bıraktın; 4.0 sn tam nefes mesafeyi dengeler": "Erken bıraktın; 4.0 sn tam nefes mesafeyi dengeler",
    "+{0} gez ileri itti": "+{0} gez ileri itti",
    "{0} gez kısalttı": "{0} gez kısalttı",
    "Rüzgâr oku {0}; açıyı buna göre {1}": "Rüzgâr oku {0}; açıyı buna göre {1}",
    "yükselt": "yükselt",
    "düşür": "düşür",
    "{0} (±{1} gez) için açıyı yükselt": "{0} (±{1} gez) için açıyı yükselt",
    "{0} (±{1} gez) için açıyı düşür": "{0} (±{1} gez) için açıyı düşür",
    "Taş sınırına çok yaklaştın (±{0} gez gerekiyor)": "Taş sınırına çok yaklaştın (±{0} gez gerekiyor)",
    "{0}g {1}{2}g rüzgâr • ": "{0}g {1}{2}g rüzgâr • ",
    "{0} gez • Hedefe {1} gez {2} (Kabul: ±{3} gez)": "{0} gez • Hedefe {1} gez {2} (Kabul: ±{3} gez)",
    "kısa": "kısa",
    "uzun": "uzun",
    "★ Tam": "★ Tam",
    "Seçili: {0}. Ok ({1}g) · Temizle ×": "Seçili: {0}. Ok ({1}g) · Temizle ×",
    "Seçili: {0} · Temizle ×": "Seçili: {0} · Temizle ×",
    "Taş veya ok seç · ←/→ · 1–0": "Taş veya ok seç · ←/→ · 1–0",
    " • Rüzgâr {0}{1}g": " • Rüzgâr {0}{1}g",
    "“{0}. Ok: {1}° açı • {2} sn nefes (%{3} uyum) • {4} gez{5}{6}.”": "“{0}. Ok: {1}° açı • {2} sn nefes (%{3} uyum) • {4} gez{5}{6}.”",
    " — En yakın okun: {0} gez (±{1}g)": " — En yakın okun: {0} gez (±{1}g)",
    "“{0} ({1} gez): {2}{3}.”": "“{0} ({1} gez): {2}{3}.”",
    "Talip": "Talip",
    "Zirve Okçusu": "Zirve Okçusu",
    "Usta Okçu": "Usta Okçu",
    "Keskin Okçu": "Keskin Okçu",
    "Okçu": "Okçu",
    "Yolun Başında": "Yolun Başında",
    " • ★{0} tam isabet": " • ★{0} tam isabet",
    "{0} / {1} taş{2}": "{0} / {1} taş{2}",
    "{0} gez": "{0} gez",
    "{0} sn • Ahenk x{1}": "{0} sn • Ahenk x{1}",
    "{0} • {1}. Gün • {2}/{3} Dengeli Nefes": "{0} • {1}. Gün • {2}/{3} Dengeli Nefes",
    "En İyi Atış: {0} gez • Toplam {1} Taş": "En İyi Atış: {0} gez • Toplam {1} Taş",
    "10 okun dağılımı: en uzak {0} gez, {1} taş vuruldu": "10 okun dağılımı: en uzak {0} gez, {1} taş vuruldu",
    "“Nefesin yayla bir oldu; Uludağ vadisinde gün aydınlandı.”": "“Nefesin yayla bir oldu; Uludağ vadisinde gün aydınlandı.”",
    "“Her ok bir nefes; her nefes Bursa sabahında zihni berraklaştırır.”": "“Her ok bir nefes; her nefes Bursa sabahında zihni berraklaştırır.”",
    " Taşı": " Taşı",
    "{0} ({1} gez)": "{0} ({1} gez)",
    "Önceki günlerde vuruldu": "Önceki günlerde vuruldu",
    "{0} • Siftah Taşı'na nişan al": "{0} • Siftah Taşı'na nişan al",
    "Basılı tut: 4 sn nefes al • Açı: sürükle ya da ↑/↓": "Basılı tut: 4 sn nefes al • Açı: sürükle ya da ↑/↓",
    "Oturum duraklatıldı • Yay sakinlikle indirildi": "Oturum duraklatıldı • Yay sakinlikle indirildi",
    "Yay sakinlikle indirildi • Devam etmek için basılı tut": "Yay sakinlikle indirildi • Devam etmek için basılı tut",
    "Açı: {0}° • Hedef: {1} ({2} gez)": "Açı: {0}° • Hedef: {1} ({2} gez)",
    "4.0 sn Doldu • Bırak!": "4.0 sn Doldu • Bırak!",
    "Basılı Tut ({0} / 4.0 sn)": "Basılı Tut ({0} / 4.0 sn)",
    "Önceki: {0}° ({1}g{2})": "Önceki: {0}° ({1}g{2})",
    "Saf ~": "Saf ~",
    " • →→ Poyraz": " • →→ Poyraz",
    " • ←← Lodos": " • ←← Lodos",
    " • → Poyraz": " • → Poyraz",
    " • ← Lodos": " • ← Lodos",
    " • Sakin": " • Sakin",
    "{0}{1} sn • %{2} uyum": "{0}{1} sn • %{2} uyum",
    "En iyi atışın ({0}g)": "En iyi atışın ({0}g)",
    "Kol dinlendirildi • Yay ok harcanmadan gevşetildi": "Kol dinlendirildi • Yay ok harcanmadan gevşetildi",
    "Kol yoruluyor, yay titriyor! ({0} sn) • Hemen bırak": "Kol yoruluyor, yay titriyor! ({0} sn) • Hemen bırak",
    "4.0 sn'lik altın pencere aşıldı • İptal için Esc veya sağ tık": "4.0 sn'lik altın pencere aşıldı • İptal için Esc veya sağ tık",
    "★ Tam kıvamında! ({0} / 4.0 sn) • {1}° açı": "★ Tam kıvamında! ({0} / 4.0 sn) • {1}° açı",
    "Rüzgârsız mesafe ~{0} gez • Rüzgâr etkisini ({1}{2}g) hesaba kattıysan bırak!": "Rüzgârsız mesafe ~{0} gez • Rüzgâr etkisini ({1}{2}g) hesaba kattıysan bırak!",
    "◎ {0} ({1} gez • ±{2} gez) hizasında! Şimdi bırak": "◎ {0} ({1} gez • ±{2} gez) hizasında! Şimdi bırak",
    "Nefes alınıyor... ({0} / 4.0 sn) • {1}° açı": "Nefes alınıyor... ({0} / 4.0 sn) • {1}° açı",
    "{0} (±{1} gez) • Rüzgârsız ~{2} gez (Rüzgârı sağ üstten oku)": "{0} (±{1} gez) • Rüzgârsız ~{2} gez (Rüzgârı sağ üstten oku)",
    "Hedef: {0} ({1} gez • ±{2} gez) • Dikey sürükle veya ↑/↓ ile açı ver": "Hedef: {0} ({1} gez • ±{2} gez) • Dikey sürükle veya ↑/↓ ile açı ver",
    "Nefes veriliyor... ({0} sn) • {1} gez": "Nefes veriliyor... ({0} sn) • {1} gez",
    "Kiriş — Uludağ’da Sabah Okçuluğu": "Kiriş — Uludağ’da Sabah Okçuluğu",
    "Ok ": "Ok ",
    "Hedef: Siftah Taşı (360 gez)": "Hedef: Siftah Taşı (360 gez)",
    "0 / 5 Taş": "0 / 5 Taş",
    "Ahenk x2": "Ahenk x2",
    "Bursa · Ok meydanı": "Bursa · Ok meydanı",
    "Bursa, ilk Osmanlı başkenti. Uludağ'ın eteğinde ipek, çini ve çınarın şehri.": "Bursa, ilk Osmanlı başkenti. Uludağ'ın eteğinde ipek, çini ve çınarın şehri.",
    "Ok meydanında önce edep, sonra nişan. Taşlar mesafeyi; her çekiş sabrı ölçer.": "Ok meydanında önce edep, sonra nişan. Taşlar mesafeyi; her çekiş sabrı ölçer.",
    "Kemankeş": "Kemankeş",
    "Geleneksel okçu.": "Geleneksel okçu.",
    "Zihgir": "Zihgir",
    "Başparmak çekişini koruyan okçu yüzüğü.": "Başparmak çekişini koruyan okçu yüzüğü.",
    "Çalışma yayı": "Çalışma yayı",
    "Hafif yayla, ok atmadan tutuş ve çekiş disiplini.": "Hafif yayla, ok atmadan tutuş ve çekiş disiplini.",
    "Gez": "Gez",
    "Tarihî okçulukta mesafe birimi.": "Tarihî okçulukta mesafe birimi.",
    "Basılı tut: Nefes al ve Siftah Taşı'na nişan al": "Basılı tut: Nefes al ve Siftah Taşı'na nişan al",
    "4 sn'de bırak • Açı: sürükle ya da ↑/↓": "4 sn'de bırak • Açı: sürükle ya da ↑/↓",
    "Gün tamam": "Gün tamam",
    "Tirkeşteki on ok vadiye ulaştı. Zihnin durulduysa pencereyi kapatıp güne dönebilirsin.": "Tirkeşteki on ok vadiye ulaştı. Zihnin durulduysa pencereyi kapatıp güne dönebilirsin.",
    "Vurulan Taş & Tam İsabet": "Vurulan Taş & Tam İsabet",
    "0 / 5 taş": "0 / 5 taş",
    "En Uzak Atış": "En Uzak Atış",
    "Nefes & Ritim Uyumu": "Nefes & Ritim Uyumu",
    "Ortalama Nefes & En Uzun Ahenk": "Ortalama Nefes & En Uzun Ahenk",
    "4.0 sn • x1": "4.0 sn • x1",
    "Okçu Defteri: 1. Gün • 10 Ok": "Okçu Defteri: 1. Gün • 10 Ok",
    "En İyi Atış: 0 gez": "En İyi Atış: 0 gez",
    "“Okçunun ilk hedefi, taştan önce kendi nefesidir.”": "“Okçunun ilk hedefi, taştan önce kendi nefesidir.”",
    "Yeni Gün": "Yeni Gün",
    "Sıradaki nişan taşı ve isabet payı": "Sıradaki nişan taşı ve isabet payı",
    "Vadi rüzgâr yönü ve şiddeti": "Vadi rüzgâr yönü ve şiddeti",
    "Seher: sabah atmosferini değiştir": "Seher: sabah atmosferini değiştir",
    "Sabah atmosferini değiştir (Seher / Sis / Kar / Bahar)": "Sabah atmosferini değiştir (Seher / Sis / Kar / Bahar)",
    "Ses ve dokunsal titreşim (M)": "Ses ve dokunsal titreşim (M)",
    "Kiriş: Uludağ’da sabah vakti geleneksel okçuluk sahnesi": "Kiriş: Uludağ’da sabah vakti geleneksel okçuluk sahnesi",
    "10 okun vadideki dağılımı ve 5 nişan taşı haritası": "10 okun vadideki dağılımı ve 5 nişan taşı haritası",
    "Vurulan nişan taşları": "Vurulan nişan taşları"
  },
  "en": {
    "%{0}": "{0}%",
    "Seher": "Dawn",
    "Uludağ Seheri": "Uludağ Dawn",
    "Gökdere Sisi": "Gökdere Mist",
    "Uludağ Karı": "Uludağ Snow",
    "Bursa Baharı": "Bursa Spring",
    "Yeşil Bursa Baharı": "Green Bursa Spring",
    "Siftah Taşı": "First Stone",
    "1. Kademe • Isınma": "Stage 1 • Warm-up",
    "İlk taş; nefesi ve tutuşu ölçer": "The first stone: find your breath and your grip",
    "Sabır Taşı": "Patience Stone",
    "2. Kademe • Denge": "Stage 2 • Balance",
    "Tutuş çalışması; rüzgârla inatlaşmadan yayı tutmak": "Hold the bow steadily; work with the wind",
    "Sükûnet Taşı": "Stillness Stone",
    "3. Kademe • Gökdere Rüzgârı": "Stage 3 • Gökdere Wind",
    "Gökdere esintisinde kalp, göz ve kiriş sükûneti": "Let heart, eye and bowstring settle in the Gökdere breeze",
    "Odak Taşı": "Focus Stone",
    "4. Kademe • Dar Hedef": "Stage 4 • Narrow Target",
    "Dar hedefte acelesiz ve tereddütsüz nişan": "Aim at the narrow target without haste or hesitation",
    "Zirve Taşı": "Summit Stone",
    "5. Kademe • Zirve": "Stage 5 • Summit",
    "En uzak taş; sabahı ve rüzgârı tek nefeste okumak": "The farthest stone: read the morning and the wind in one breath",
    "“Okçunun ilk hedefi, taştan önce kendi nefesinin sakinliğidir.”": "“Before the stone, the archer aims for a quiet breath.”",
    "“Yay elde, nefes sakinleşince ok kendi yolunu bilir.”": "“With the bow in hand and the breath at ease, let the arrow find its way.”",
    "“Acele ok hedefe varmaz; sakin gerilen yay yolunu bulur.”": "“A hurried arrow loses its way; a steady draw finds the target.”",
    "“Rüzgâra karşı durulmaz, rüzgârı okuyup nefesle ahenk kurulur.”": "“Read the wind, then let your breath find its rhythm.”",
    "Ses Açık": "Sound On",
    "Sessiz": "Muted",
    "Ses Açık: sesi ve titreşimi kapat": "Sound On: mute sound and vibration",
    "Sessiz: sesi ve titreşimi aç": "Muted: enable sound and vibration",
    ": sabah atmosferini değiştir": ": change the morning atmosphere",
    "5/5 taş tamam!": "5/5 stones reached!",
    "Tam isabet için at": "Aim for the centre",
    "Hedef: {0} ({1} gez)": "Target: {0} ({1} gez)",
    "±{0} gez{1}": "±{0} gez{1}",
    " • ipucusuz": " • unaided",
    "{0} / {1} Taş": "{0} / {1} Stones",
    "Ahenk x{0}": "Rhythm x{0}",
    "Sakin": "Calm",
    "Sert Poyraz": "Strong NE",
    "Sert Lodos": "Strong SW",
    "Poyraz": "NE Wind",
    "Lodos": "SW Wind",
    "Doğu Hafif": "Light East",
    "Batı Hafif": "Light West",
    "Nefes alınıyor... (0.0 / 4.0 sn) • {0}° açı": "Breathe in... (0.0 / 4.0 s) • {0}° aim",
    "{0} (±{1} gez) • Terazi rüzgârsız mesafeyi verir, rüzgâr payını ekle!": "{0} (±{1} gez) • The estimate excludes wind; allow for drift!",
    "{0} (±{1} gez) • Hedef: {2} ({3} gez)": "{0} (±{1} gez) • Target: {2} ({3} gez)",
    "Yay indirildi • Hedef: {0} ({1} gez • ±{2} gez)": "Bow lowered • Target: {0} ({1} gez • ±{2} gez)",
    "Hazır olduğunda basılı tut ve 4.0 sn sakin nefesle ger": "When ready, hold and draw with a quiet 4.0 s breath",
    "Nefes veriliyor... (4.0 sn)": "Breathe out... (4.0 s)",
    "Ok {0}° açıyla Uludağ vadisinde süzülüyor": "The arrow glides through the Uludağ valley at {0}°",
    "★ TAM İSABET • {0}!": "★ BULLSEYE • {0}!",
    "{0} vuruldu!": "{0} reached!",
    "{0} gez (±{1} gez fark){2}": "{0} gez (±{1} gez from centre){2}",
    " • Ahenk x{0}": " • Rhythm x{0}",
    "Yeni en iyi atışın! • {0} gez": "A new personal best! • {0} gez",
    "Okçu Defteri güncellendi": "Archer’s journal updated",
    "★ Tam isabet! ": "★ Bullseye! ",
    "{0}{1} vuruldu ({2} gez • %{3} uyum)": "{0}{1} reached ({2} gez • {3}% harmony)",
    "Yeni Hedef: {0} ({1} gez • ±{2} gez){3}": "Next: {0} ({1} gez • ±{2} gez){3}",
    " • Rüzgâr telafisine dikkat!": " • Allow for the wind!",
    "Beş nişan taşının tamamı vuruldu!": "All five target stones reached!",
    "Yayı 4.3 sn'den fazla tutunca kol titredi; tam 4.0 sn'de bırak": "Holding beyond 4.3 s strained your arm; release at 4.0 s",
    "Erken bıraktın; 4.0 sn tam nefes mesafeyi dengeler": "An early release; a full 4.0 s breath steadies the range",
    "+{0} gez ileri itti": "pushed it {0} gez farther",
    "{0} gez kısalttı": "shortened it by {0} gez",
    "Rüzgâr oku {0}; açıyı buna göre {1}": "The wind {0}; {1} your aim to compensate",
    "yükselt": "raise",
    "düşür": "lower",
    "{0} (±{1} gez) için açıyı yükselt": "Raise your aim for {0} (±{1} gez)",
    "{0} (±{1} gez) için açıyı düşür": "Lower your aim for {0} (±{1} gez)",
    "Taş sınırına çok yaklaştın (±{0} gez gerekiyor)": "Very close to the stone (within ±{0} gez needed)",
    "{0}g {1}{2}g rüzgâr • ": "{0}g {1}{2}g wind • ",
    "{0} gez • Hedefe {1} gez {2} (Kabul: ±{3} gez)": "{0} gez • {1} gez {2} of target (within ±{3} gez needed)",
    "kısa": "short",
    "uzun": "beyond",
    "★ Tam": "★ Centre",
    "Seçili: {0}. Ok ({1}g) · Temizle ×": "Selected: Arrow {0} ({1}g) · Clear ×",
    "Seçili: {0} · Temizle ×": "Selected: {0} · Clear ×",
    "Taş veya ok seç · ←/→ · 1–0": "Select stone or arrow · ←/→ · 1–0",
    " • Rüzgâr {0}{1}g": " • Wind {0}{1}g",
    "“{0}. Ok: {1}° açı • {2} sn nefes (%{3} uyum) • {4} gez{5}{6}.”": "“Arrow {0}: {1}° aim • {2} s breath ({3}% harmony) • {4} gez{5}{6}.”",
    " — En yakın okun: {0} gez (±{1}g)": " — Your closest arrow: {0} gez (±{1}g)",
    "“{0} ({1} gez): {2}{3}.”": "“{0} ({1} gez): {2}{3}.”",
    "Talip": "Learner",
    "Zirve Okçusu": "Summit Archer",
    "Usta Okçu": "Master Archer",
    "Keskin Okçu": "Keen Archer",
    "Okçu": "Archer",
    "Yolun Başında": "First Steps",
    " • ★{0} tam isabet": " • ★ Centre hits: {0}",
    "{0} / {1} taş{2}": "{0} / {1} stones{2}",
    "{0} gez": "{0} gez",
    "{0} sn • Ahenk x{1}": "{0} s • Rhythm x{1}",
    "{0} • {1}. Gün • {2}/{3} Dengeli Nefes": "{0} • Day {1} • {2}/{3} Steady Breaths",
    "En İyi Atış: {0} gez • Toplam {1} Taş": "Best: {0} gez • Total stones: {1}",
    "10 okun dağılımı: en uzak {0} gez, {1} taş vuruldu": "10-arrow map: farthest {0} gez, {1} stones reached",
    "“Nefesin yayla bir oldu; Uludağ vadisinde gün aydınlandı.”": "“Breath and bow moved as one; morning filled the Uludağ valley.”",
    "“Her ok bir nefes; her nefes Bursa sabahında zihni berraklaştırır.”": "“Each arrow, a breath; each breath, a clearer Bursa morning.”",
    " Taşı": " Stone",
    "{0} ({1} gez)": "{0} ({1} gez)",
    "Önceki günlerde vuruldu": "Reached on a previous day",
    "{0} • Siftah Taşı'na nişan al": "{0} • Aim at the First Stone",
    "Basılı tut: 4 sn nefes al • Açı: sürükle ya da ↑/↓": "Hold: breathe in for 4 s • Aim: drag or ↑/↓",
    "Oturum duraklatıldı • Yay sakinlikle indirildi": "Session paused • Bow gently lowered",
    "Yay sakinlikle indirildi • Devam etmek için basılı tut": "Bow gently lowered • Hold to continue",
    "Açı: {0}° • Hedef: {1} ({2} gez)": "Aim: {0}° • Target: {1} ({2} gez)",
    "4.0 sn Doldu • Bırak!": "4.0 s • Release!",
    "Basılı Tut ({0} / 4.0 sn)": "Hold ({0} / 4.0 s)",
    "Önceki: {0}° ({1}g{2})": "Previous: {0}° ({1}g{2})",
    "Saf ~": "Still-air ~",
    " • →→ Poyraz": " • →→ NE wind",
    " • ←← Lodos": " • ←← SW wind",
    " • → Poyraz": " • → NE wind",
    " • ← Lodos": " • ← SW wind",
    " • Sakin": " • Calm",
    "{0}{1} sn • %{2} uyum": "{0}{1} s • {2}% harmony",
    "En iyi atışın ({0}g)": "Your best ({0}g)",
    "Kol dinlendirildi • Yay ok harcanmadan gevşetildi": "Arm rested • Bow lowered without using an arrow",
    "Kol yoruluyor, yay titriyor! ({0} sn) • Hemen bırak": "Arm tiring, bow shaking! ({0} s) • Release now",
    "4.0 sn'lik altın pencere aşıldı • İptal için Esc veya sağ tık": "Past the 4.0 s golden window • Esc or right-click to cancel",
    "★ Tam kıvamında! ({0} / 4.0 sn) • {1}° açı": "★ Just right! ({0} / 4.0 s) • {1}° aim",
    "Rüzgârsız mesafe ~{0} gez • Rüzgâr etkisini ({1}{2}g) hesaba kattıysan bırak!": "Still-air range ~{0} gez • Allow for drift ({1}{2}g), then release!",
    "◎ {0} ({1} gez • ±{2} gez) hizasında! Şimdi bırak": "◎ On course for {0} ({1} gez • ±{2} gez)! Release now",
    "Nefes alınıyor... ({0} / 4.0 sn) • {1}° açı": "Breathe in... ({0} / 4.0 s) • {1}° aim",
    "{0} (±{1} gez) • Rüzgârsız ~{2} gez (Rüzgârı sağ üstten oku)": "{0} (±{1} gez) • Still-air ~{2} gez (read wind at top right)",
    "Hedef: {0} ({1} gez • ±{2} gez) • Dikey sürükle veya ↑/↓ ile açı ver": "Target: {0} ({1} gez • ±{2} gez) • Drag vertically or use ↑/↓ to aim",
    "Nefes veriliyor... ({0} sn) • {1} gez": "Breathe out... ({0} s) • {1} gez",
    "Kiriş — Uludağ’da Sabah Okçuluğu": "Kiriş — Morning Archery at Uludağ",
    "Ok ": "Arrow ",
    "Hedef: Siftah Taşı (360 gez)": "Target: First Stone (360 gez)",
    "0 / 5 Taş": "0 / 5 Stones",
    "Ahenk x2": "Rhythm x2",
    "Bursa · Ok meydanı": "Bursa · Archery ground",
    "Bursa, ilk Osmanlı başkenti. Uludağ'ın eteğinde ipek, çini ve çınarın şehri.": "Bursa, the first Ottoman capital. A city of silk, tilework and plane trees beneath Uludağ.",
    "Ok meydanında önce edep, sonra nişan. Taşlar mesafeyi; her çekiş sabrı ölçer.": "At the archery ground, respect comes before aim. The stones mark distance; each draw practises patience.",
    "Kemankeş": "Kemankeş · traditional archer",
    "Geleneksel okçu.": "An archer in the Turkish bow tradition.",
    "Zihgir": "Zihgir · thumb ring",
    "Başparmak çekişini koruyan okçu yüzüğü.": "A ring that protects the thumb during the draw.",
    "Çalışma yayı": "Practice bow",
    "Hafif yayla, ok atmadan tutuş ve çekiş disiplini.": "A light bow for practising grip and draw without shooting.",
    "Gez": "Gez · range unit",
    "Tarihî okçulukta mesafe birimi.": "A historical archery unit of distance; used for range here.",
    "Basılı tut: Nefes al ve Siftah Taşı'na nişan al": "Hold: breathe in and aim at the First Stone",
    "4 sn'de bırak • Açı: sürükle ya da ↑/↓": "Release at 4 s • Aim: drag or ↑/↓",
    "Gün tamam": "Day complete",
    "Tirkeşteki on ok vadiye ulaştı. Zihnin durulduysa pencereyi kapatıp güne dönebilirsin.": "All ten arrows have reached the valley. When your mind feels settled, close this window and return to your day.",
    "Vurulan Taş & Tam İsabet": "Stones Reached & Bullseyes",
    "0 / 5 taş": "0 / 5 stones",
    "En Uzak Atış": "Farthest Shot",
    "Nefes & Ritim Uyumu": "Breath & Rhythm Harmony",
    "Ortalama Nefes & En Uzun Ahenk": "Average Breath & Longest Rhythm",
    "4.0 sn • x1": "4.0 s • x1",
    "Okçu Defteri: 1. Gün • 10 Ok": "Archer’s Journal: Day 1 • 10 Arrows",
    "En İyi Atış: 0 gez": "Best Shot: 0 gez",
    "“Okçunun ilk hedefi, taştan önce kendi nefesidir.”": "“Before the stone, the archer’s first target is the breath.”",
    "Yeni Gün": "New Day",
    "Sıradaki nişan taşı ve isabet payı": "Next target stone and hit tolerance",
    "Vadi rüzgâr yönü ve şiddeti": "Valley wind direction and strength",
    "Seher: sabah atmosferini değiştir": "Dawn: change the morning atmosphere",
    "Sabah atmosferini değiştir (Seher / Sis / Kar / Bahar)": "Change the morning (Dawn / Mist / Snow / Spring)",
    "Ses ve dokunsal titreşim (M)": "Sound and vibration (M)",
    "Kiriş: Uludağ’da sabah vakti geleneksel okçuluk sahnesi": "Kiriş: traditional archery at dawn beneath Uludağ",
    "10 okun vadideki dağılımı ve 5 nişan taşı haritası": "Map of ten arrows in the valley and five target stones",
    "Vurulan nişan taşları": "Target stones reached"
  }
};
  const LANGUAGE_KEY = 'kiris_dil_v1';
  let language = (() => {
    try { const saved = localStorage.getItem(LANGUAGE_KEY); if (saved === 'tr' || saved === 'en') return saved; } catch (e) {}
    return (navigator.languages?.[0] || navigator.language || 'tr').toLowerCase().startsWith('tr') ? 'tr' : 'en';
  })();
  function translate(key, values = []) {
    return I18N[language][key].replace(/\{(\d+)\}/g, (_, i) => String(values[Number(i)]));
  }
  function localizeDocument() {
    document.documentElement.lang = language;
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = translate(el.dataset.i18n); });
    for (const attr of ['title', 'aria-label']) {
      document.querySelectorAll('[data-i18n-' + attr + ']').forEach(el => { el.setAttribute(attr, translate(el.getAttribute('data-i18n-' + attr))); });
    }
    for (const id of ['languageToggleBtn', 'endLanguageToggleBtn']) {
      const btn = document.getElementById(id);
      btn.textContent = language === 'tr' ? 'EN' : 'TR';
      btn.setAttribute('aria-label', language === 'tr' ? 'Dil: Türkçe. Switch to English' : 'Language: English. Türkçeye geç');
      btn.title = language === 'tr' ? 'Switch to English' : 'Türkçeye geç';
    }
  }


  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const valleyMapCanvas = document.getElementById('valleyMapCanvas');
  const mapCtx = valleyMapCanvas.getContext('2d');

  const quiverDotsEl = document.getElementById('quiverDots');
  const arrowCountTextEl = document.getElementById('arrowCountText');
  const targetStoneTextEl = document.getElementById('targetStoneText');
  const targetTierTagEl = document.getElementById('targetTierTag');
  const conqueredBadgeEl = document.getElementById('conqueredBadge');
  const streakBadgeEl = document.getElementById('streakBadge');
  const windTextEl = document.getElementById('windText');
  const windDriftEl = document.getElementById('windDrift');
  const windSvgEl = document.getElementById('windSvg');
  const seasonToggleBtn = document.getElementById('seasonToggleBtn');
  const seasonSvgPathEl = document.getElementById('seasonSvgPath');
  const seasonLabelEl = document.getElementById('seasonLabel');
  const soundToggleBtn = document.getElementById('soundToggleBtn');
  const soundSvgPathEl = document.getElementById('soundSvgPath');
  const soundLabelEl = document.getElementById('soundLabel');
  const guideCardEl = document.getElementById('guideCard');
  const guideMainEl = document.getElementById('guideMain');
  const guideSubEl = document.getElementById('guideSub');
  const srStatusEl = document.getElementById('srStatus');
  const endModalEl = document.getElementById('endModal');
  const endRankBadgeEl = document.getElementById('endRankBadge');
  const statMaxDistEl = document.getElementById('statMaxDist');
  const statBreathSyncEl = document.getElementById('statBreathSync');
  const statStonesEl = document.getElementById('statStones');
  const statCalmRhythmEl = document.getElementById('statCalmRhythm');
  const defterLeftEl = document.getElementById('defterLeft');
  const defterRightEl = document.getElementById('defterRight');
  const stoneSealsRowEl = document.getElementById('stoneSealsRow');
  const endReflectionEl = document.getElementById('endReflection');
  const restartBtn = document.getElementById('restartBtn');

  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReducedMotion = motionPreference.matches;
  motionPreference.addEventListener('change', (e) => { prefersReducedMotion = e.matches; });

  const TOTAL_ARROWS = 10;
  const IDEAL_INHALE = 4.0;
  const IDEAL_EXHALE = 4.0;
  const DEFAULT_AIM_DEG = 36;
  const BULL_TOLERANCE_GEZ = 7;
  const MAX_HOLD_AUTO_CANCEL_SEC = 10.0; // Uzun basma unutulursa 10 sn'de ok harcamadan sakinlikle gevşet

  // 4 Farklı Uludağ ve Bursa Sabahı (Çeşitlilik ama Sadelik)
  const MORNING_MODES = [
    {
      id: 'seher',
      get name() { return translate("Seher"); },
      get fullName() { return translate("Uludağ Seheri"); },
      sky0: ['#050812', '#0f2048'],
      sky1: ['#0b152c', '#1c3b82'],
      sky2: ['#15274e', '#2d5ec7'],
      sky3: ['#442848', '#e26a38'],
      sky4: ['#b34222', '#ffca7a'],
      mtn1Top: ['#17264a', '#2b4d94'],
      mtn1Bot: ['#0d162b', '#192d59'],
      mtn2: ['#0c1528', '#162952'],
      mtn3: ['#08101f', '#10243d'],
      mistBoost: 1.0,
      snowBoost: 1.0,
      particleType: 'pollen'
    },
    {
      id: 'sis',
      get name() { return translate("Gökdere Sisi"); },
      get fullName() { return translate("Gökdere Sisi"); },
      sky0: ['#070d18', '#182c4d'],
      sky1: ['#111e34', '#2a4a78'],
      sky2: ['#1e3354', '#4b73a8'],
      sky3: ['#3b4461', '#b88672'],
      sky4: ['#7d6760', '#f2cfa0'],
      mtn1Top: ['#1d2e52', '#3a5b8c'],
      mtn1Bot: ['#121e36', '#233b63'],
      mtn2: ['#101c33', '#1f365c'],
      mtn3: ['#0b1426', '#162947'],
      mistBoost: 1.95,
      snowBoost: 0.9,
      particleType: 'mist'
    },
    {
      id: 'kar',
      get name() { return translate("Uludağ Karı"); },
      get fullName() { return translate("Uludağ Karı"); },
      sky0: ['#060b17', '#132852'],
      sky1: ['#0f1d38', '#224687'],
      sky2: ['#1c3461', '#3d70c4'],
      sky3: ['#3d3d66', '#c97d6b'],
      sky4: ['#8c5b56', '#ffe0b5'],
      mtn1Top: ['#223866', '#436bb3'],
      mtn1Bot: ['#132140', '#243f73'],
      mtn2: ['#101d38', '#1d3666'],
      mtn3: ['#0a1428', '#14294d'],
      mistBoost: 1.25,
      snowBoost: 1.75,
      particleType: 'snow'
    },
    {
      id: 'bahar',
      get name() { return translate("Bursa Baharı"); },
      get fullName() { return translate("Yeşil Bursa Baharı"); },
      sky0: ['#050c14', '#0f2b48'],
      sky1: ['#0a1c2e', '#194a75'],
      sky2: ['#13334f', '#29739e'],
      sky3: ['#3b334f', '#e07b42'],
      sky4: ['#a84c24', '#ffd27d'],
      mtn1Top: ['#142b47', '#24597a'],
      mtn1Bot: ['#0c1c30', '#163852'],
      mtn2: ['#0a1a2b', '#14384a'],
      mtn3: ['#071421', '#0e2b38'],
      mistBoost: 1.1,
      snowBoost: 0.65,
      particleType: 'blossom'
    }
  ];

  // Çınarın sabit taç geometrisi; kare başına yeni dizi ayrılmaz.
  const PLANE_CROWN = [[-22,-32,18,11],[-8,-39,19,12],[10,-40,20,12],[26,-31,17,10],[0,-28,26,12]];

  // 5 Kademeli Nişan Taşı
  const STONES = [
    {
      gez: 360,
      get name() { return translate("Siftah Taşı"); },
      get tier() { return translate("1. Kademe • Isınma"); },
      get lore() { return translate("İlk taş; nefesi ve tutuşu ölçer"); },
      height: 42,
      cap: 'sivri',
      freq: 293.66,
      hintDeg: 26,
      tolerance: 38,
      breathWin: 0.55,
      windMult: 0.75,
      blindWind: false,
      conquered: false,
      bull: false
    },
    {
      gez: 500,
      get name() { return translate("Sabır Taşı"); },
      get tier() { return translate("2. Kademe • Denge"); },
      get lore() { return translate("Tutuş çalışması; rüzgârla inatlaşmadan yayı tutmak"); },
      height: 48,
      cap: 'yuvarlak',
      freq: 329.63,
      hintDeg: 31,
      tolerance: 30,
      breathWin: 0.45,
      windMult: 1.0,
      blindWind: false,
      conquered: false,
      bull: false
    },
    {
      gez: 620,
      get name() { return translate("Sükûnet Taşı"); },
      get tier() { return translate("3. Kademe • Gökdere Rüzgârı"); },
      get lore() { return translate("Gökdere esintisinde kalp, göz ve kiriş sükûneti"); },
      height: 55,
      cap: 'lale',
      freq: 392.00,
      hintDeg: 36,
      tolerance: 24,
      breathWin: 0.36,
      windMult: 1.35,
      blindWind: true,
      conquered: false,
      bull: false
    },
    {
      gez: 740,
      get name() { return translate("Odak Taşı"); },
      get tier() { return translate("4. Kademe • Dar Hedef"); },
      get lore() { return translate("Dar hedefte acelesiz ve tereddütsüz nişan"); },
      height: 60,
      cap: 'kubbe',
      freq: 440.00,
      hintDeg: 40,
      tolerance: 19,
      breathWin: 0.30,
      windMult: 1.65,
      blindWind: true,
      conquered: false,
      bull: false
    },
    {
      gez: 850,
      get name() { return translate("Zirve Taşı"); },
      get tier() { return translate("5. Kademe • Zirve"); },
      get lore() { return translate("En uzak taş; sabahı ve rüzgârı tek nefeste okumak"); },
      height: 68,
      cap: 'zirve',
      freq: 523.25,
      hintDeg: 44,
      tolerance: 15,
      breathWin: 0.24,
      windMult: 1.95,
      blindWind: true,
      conquered: false,
      bull: false
    }
  ];

  // Gün sonu notları
  const REFLECTIONS = () => [
    translate("“Okçunun ilk hedefi, taştan önce kendi nefesinin sakinliğidir.”"),
    translate("“Yay elde, nefes sakinleşince ok kendi yolunu bilir.”"),
    translate("“Acele ok hedefe varmaz; sakin gerilen yay yolunu bulur.”"),
    translate("“Rüzgâra karşı durulmaz, rüzgârı okuyup nefesle ahenk kurulur.”")
  ];

  const state = {
    width: window.innerWidth,
    height: window.innerHeight,
    morningIdx: 0,
    arrowIndex: 0,
    phase: 'IDLE', // IDLE | INHALE | FLIGHT | SETTLE | DONE
    hasInteractedOnce: false, // İlk 30 sn görsel öğretici için
    inhaleStart: 0,
    inhaleDuration: 0,
    settleElapsed: 0,
    wind: 0.14,
    baseWind: 0.16,
    targetWind: 0.18,
    dawnProgress: 0,
    targetDawn: 0,
    frameInterval: 1 / 60,
    cameraZoom: 1,
    cameraZoomVel: 0,
    cameraX: 0,
    cameraVel: 0,
    targetCameraX: 0,
    // Mesafe Mücadelesi & Ustalık
    activeTargetIdx: 0,
    conqueredCount: 0,
    bullCount: 0,
    harmonyStreak: 0,
    maxStreak: 1,
    estimatedGez: 360,
    pureGez: 360,
    liveWindDriftGez: 0,
    // Yay, Kepaze Açısı, Geri Tepme (Recoil) ve Yorgunluk Titremesi
    drawAmount: 0,
    drawVel: 0,
    recoilOffset: 0,
    aimAngleDeg: 26,
    targetAimDeg: 26,
    aimVel: 0,
    tremorDeg: 0,
    strainAmount: 0,
    grabStartY: null,
    grabStartAim: 26,
    activePointerId: null,
    activePointerType: 'mouse',
    inhaleFromKeyboard: false,
    stringVibTime: 99,
    preAimFlashTime: 0,
    lastAimTickMs: 0,
    peakChimePlayed: false,
    // Sahne Koleksiyonları
    sessionStartBestGez: 0,
    selectedModalStoneIdx: null,
    selectedModalShotIdx: null,
    hoveredModalShotIdx: null,
    defaultModalReflection: '',
    lastShot: null,
    lastWindLabelCache: '',
    lastWindEastCache: null,
    shots: [],
    landedArrows: [],
    landingEffects: [],
    floatingBanners: [],
    startledBirds: [],
    activeArrow: null,
    grassMid: [],
    grassFore: [],
    stars: [],
    bursaLights: [],
    cypressTrees: [],
    birdFlocks: [],
    windStreaks: [],
    pollen: [],
    time: 0,
    nextBirdSoundTime: 3.0
  };

  // --- SAKİN OKÇU DEFTERİ (localStorage, bağımlılık döngüsüz) ---
  const defter = {
    key: 'kiris_defter_v1',
    data: {
      sessions: 0,
      totalArrows: 0,
      bestGez: 0,
      totalStones: 0,
      totalBull: 0,
      lastMorningIdx: 0,
      conqueredStones: {},
      bullStones: {}
    },
    load() {
      try {
        const raw = window.localStorage.getItem(this.key);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
            // Bozuk ya da elle değiştirilmiş kayıt oyunu durdurmasın: yalnız sonlu, negatif olmayan tam sayılar
            const count = (v, max) => {
              const n = Math.floor(Number(v));
              return Number.isFinite(n) && n > 0 ? Math.min(n, max) : 0;
            };
            this.data.sessions = count(parsed.sessions, 1e6);
            this.data.totalArrows = count(parsed.totalArrows, 1e7);
            this.data.bestGez = count(parsed.bestGez, 920);
            this.data.totalStones = count(parsed.totalStones, 1e7);
            this.data.totalBull = count(parsed.totalBull, 1e7);
            this.data.lastMorningIdx = count(parsed.lastMorningIdx, 1e6) % MORNING_MODES.length;
            if (parsed.conqueredStones && typeof parsed.conqueredStones === 'object' && !Array.isArray(parsed.conqueredStones)) {
              this.data.conqueredStones = parsed.conqueredStones;
            }
            if (parsed.bullStones && typeof parsed.bullStones === 'object' && !Array.isArray(parsed.bullStones)) {
              this.data.bullStones = parsed.bullStones;
            }
          }
        }
      } catch (e) {}
    },
    recordSession(maxGez, stonesConquered, bullHits) {
      this.data.sessions += 1;
      this.data.totalArrows += TOTAL_ARROWS;
      this.data.bestGez = Math.max(this.data.bestGez, maxGez);
      this.data.totalStones += stonesConquered;
      this.data.totalBull += bullHits;
      this.data.lastMorningIdx = state.morningIdx;
      STONES.forEach(st => {
        const k = String(st.gez);
        if (st.conquered) this.data.conqueredStones[k] = true;
        if (st.bull) this.data.bullStones[k] = true;
      });
      this.save();
    },
    save() {
      try {
        window.localStorage.setItem(this.key, JSON.stringify(this.data));
      } catch (e) {}
    }
  };

  // --- HAFİF DOKUNSAL TİTREŞİM (navigator.vibrate varsa, ses/sessiz ile uyumlu) ---
  const haptics = {
    pulse(pattern) {
      if (!sound.enabled || prefersReducedMotion) return;
      try {
        if (navigator.vibrate) {
          navigator.vibrate(pattern);
        }
      } catch (e) {}
    }
  };

  // --- REHBER KARTI VE EKRAN OKUYUCU DUYURUSU ---
  // Sayaç her karede değişir; DOM'a yalnız metin değişince yazılır ve canlı bölge olarak okutulmaz.
  let guideMainCache = guideMainEl.textContent;
  let guideSubCache = guideSubEl.textContent;

  function setGuideMain(text) {
    if (text === guideMainCache) return;
    guideMainCache = text;
    guideMainEl.textContent = text;
  }

  function setGuideSub(text) {
    if (text === guideSubCache) return;
    guideSubCache = text;
    guideSubEl.textContent = text;
  }

  // Yalnız anlamlı anlar (atış sonucu, yay indirildi) ekran okuyucuya duyurulur
  function announce(text) {
    srStatusEl.textContent = text;
  }

  // --- YARDIMCI MATEMATİK VE FİZİK ---
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function lerpColor(hex1, hex2, t) {
    const c1 = parseInt(hex1.slice(1), 16);
    const c2 = parseInt(hex2.slice(1), 16);
    const r = Math.round(lerp((c1 >> 16) & 255, (c2 >> 16) & 255, t));
    const g = Math.round(lerp((c1 >> 8) & 255, (c2 >> 8) & 255, t));
    const b = Math.round(lerp(c1 & 255, c2 & 255, t));
    return `rgb(${r},${g},${b})`;
  }

  function stepSpring(cur, vel, target, stiffness, damping, dt) {
    const acc = (target - cur) * stiffness - vel * damping;
    vel += acc * dt;
    cur += vel * dt;
    return [cur, vel];
  }

  function rubberband(val, min, max, range = 8, coeff = 0.52) {
    if (val < min) {
      const over = min - val;
      return min - (over * range * coeff) / (range + coeff * over);
    }
    if (val > max) {
      const over = val - max;
      return max + (over * range * coeff) / (range + coeff * over);
    }
    return val;
  }

  function getActiveTargetStone() {
    return STONES[Math.min(state.activeTargetIdx, STONES.length - 1)];
  }

  function getActiveMorning() {
    return MORNING_MODES[state.morningIdx % MORNING_MODES.length];
  }

  function computeShotMetrics(pullSec, effectiveAimDeg, harmony, includeJitter = false) {
    const targetStone = getActiveTargetStone();
    const normAngle = clamp((effectiveAimDeg - 26) / (44 - 26), -0.25, 1.25);
    const angleFactor = normAngle <= 1.0
      ? normAngle
      : 1.0 - (normAngle - 1.0) * 0.55;

    const targetForAngle = 360 + angleFactor * 490;
    const pullRatio = clamp(pullSec / IDEAL_INHALE, 0.12, 1.35);

    let pullPower;
    if (pullRatio <= 1.0) {
      pullPower = 0.32 + 0.68 * Math.sin(pullRatio * (Math.PI / 2));
    } else if (pullSec <= 4.35) {
      pullPower = 1.0 - (pullSec - 4.0) * 0.08;
    } else {
      pullPower = Math.max(0.72, 0.97 - (pullSec - 4.35) * 0.22);
    }

    const pureGez = Math.round(targetForAngle * pullPower);

    const streakProtection = state.harmonyStreak >= 2 ? 0.38 : 0.22;
    const windMult = targetStone.windMult || 1.0;
    const rawWindDrift = state.wind * windMult * (1 - harmony * streakProtection) * (24 + Math.max(0, angleFactor) * 22);
    const windDriftGez = Math.round(rawWindDrift);

    const overdrawPenalty = pullSec > 4.35 ? (pullSec - 4.35) * 18 : 0;
    const jitter = includeJitter
      ? ((1 - harmony) * (Math.random() * 14 - 7)) + (overdrawPenalty * (Math.random() - 0.5))
      : 0;

    const finalGez = clamp(Math.round(pureGez + windDriftGez + jitter), 160, 920);
    return { pureGez, windDriftGez, finalGez };
  }

  // --- WEB AUDIO API SOUNDSCAPE ---
  const sound = {
    ctx: null,
    enabled: true,
    initialized: false,
    masterGain: null,
    pinkBuffer: null,
    whiteBuffer: null,
    windBodyFilter: null,
    windBodyGain: null,
    windAirFilter: null,
    windAirGain: null,
    leafFilter: null,
    leafGain: null,
    birdBus: null,
    drawNodes: null,
    exhaleNodes: null,

    init() {
      if (this.initialized) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.initialized = true;

      const sr = this.ctx.sampleRate;
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.enabled ? 1.0 : 0.0;

      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -18;
      comp.knee.value = 22;
      comp.ratio.value = 3.5;
      comp.attack.value = 0.01;
      comp.release.value = 0.25;

      this.masterGain.connect(comp);
      comp.connect(this.ctx.destination);

      const len = sr * 4;
      this.pinkBuffer = this.ctx.createBuffer(1, len, sr);
      this.whiteBuffer = this.ctx.createBuffer(1, len, sr);
      const pinkOut = this.pinkBuffer.getChannelData(0);
      const whiteOut = this.whiteBuffer.getChannelData(0);

      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        whiteOut[i] = w;
        b0 = 0.99886 * b0 + w * 0.0555179;
        b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.96900 * b2 + w * 0.1538520;
        b3 = 0.86650 * b3 + w * 0.3104856;
        b4 = 0.55000 * b4 + w * 0.5329522;
        b5 = -0.7616 * b5 - w * 0.0168980;
        pinkOut[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.045;
        b6 = w * 0.115926;
      }

      const windBodySrc = this.ctx.createBufferSource();
      windBodySrc.buffer = this.pinkBuffer;
      windBodySrc.loop = true;
      this.windBodyFilter = this.ctx.createBiquadFilter();
      this.windBodyFilter.type = 'lowpass';
      this.windBodyFilter.frequency.value = 210;
      this.windBodyGain = this.ctx.createGain();
      this.windBodyGain.gain.value = 0.025;
      windBodySrc.connect(this.windBodyFilter);
      this.windBodyFilter.connect(this.windBodyGain);
      this.windBodyGain.connect(this.masterGain);
      windBodySrc.start(0);

      const windAirSrc = this.ctx.createBufferSource();
      windAirSrc.buffer = this.pinkBuffer;
      windAirSrc.loop = true;
      this.windAirFilter = this.ctx.createBiquadFilter();
      this.windAirFilter.type = 'bandpass';
      this.windAirFilter.frequency.value = 390;
      this.windAirFilter.Q.value = 1.9;
      this.windAirGain = this.ctx.createGain();
      this.windAirGain.gain.value = 0.015;
      windAirSrc.connect(this.windAirFilter);
      this.windAirFilter.connect(this.windAirGain);
      this.windAirGain.connect(this.masterGain);
      windAirSrc.start(0.7);

      const leafSrc = this.ctx.createBufferSource();
      leafSrc.buffer = this.whiteBuffer;
      leafSrc.loop = true;
      const leafHp = this.ctx.createBiquadFilter();
      leafHp.type = 'highpass';
      leafHp.frequency.value = 1650;
      this.leafFilter = this.ctx.createBiquadFilter();
      this.leafFilter.type = 'bandpass';
      this.leafFilter.frequency.value = 2800;
      this.leafFilter.Q.value = 1.4;
      this.leafGain = this.ctx.createGain();
      this.leafGain.gain.value = 0.004;
      leafSrc.connect(leafHp);
      leafHp.connect(this.leafFilter);
      this.leafFilter.connect(this.leafGain);
      this.leafGain.connect(this.masterGain);
      leafSrc.start(1.3);

      this.birdBus = this.ctx.createGain();
      this.birdBus.gain.value = 1.0;
      this.birdBus.connect(this.masterGain);

      const delay = this.ctx.createDelay(0.5);
      delay.delayTime.value = 0.22;
      const echoFilter = this.ctx.createBiquadFilter();
      echoFilter.type = 'lowpass';
      echoFilter.frequency.value = 1600;
      const echoGain = this.ctx.createGain();
      echoGain.gain.value = 0.24;

      this.birdBus.connect(delay);
      delay.connect(echoFilter);
      echoFilter.connect(echoGain);
      echoGain.connect(this.masterGain);
    },

    resume() {
      if (!this.initialized) this.init();
      // iOS'ta arama/Siri sonrası 'interrupted' durumu da geri alınır
      if (this.ctx && this.ctx.state !== 'running' && this.ctx.state !== 'closed') {
        this.ctx.resume().catch(() => {});
      }
    },

    suspend() {
      this.stopBowDraw();
      this.stopExhale();
      if (this.ctx && this.ctx.state === 'running') {
        this.ctx.suspend().catch(() => {});
      }
    },

    toggle() {
      this.enabled = !this.enabled;
      if (!this.enabled) {
        this.stopBowDraw();
        this.stopExhale();
      }
      this.updateUI();
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(this.enabled ? 1.0 : 0.0, this.ctx.currentTime, 0.04);
      }
      if (this.enabled && this.initialized) this.resume();
    },

    updateUI() {
      soundToggleBtn.setAttribute('aria-pressed', String(this.enabled));
      soundLabelEl.textContent = this.enabled ? translate("Ses Açık") : translate("Sessiz");
      // Erişilebilir ad görünen etiketle başlar (sesle komut verenler düğmeyi ekrandaki adıyla çağırır)
      soundToggleBtn.setAttribute('aria-label', this.enabled ? translate("Ses Açık: sesi ve titreşimi kapat") : translate("Sessiz: sesi ve titreşimi aç"));
      soundSvgPathEl.setAttribute(
        'd',
        this.enabled
          ? 'M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14'
          : 'M11 5L6 9H2v6h4l5 4V5zM22 9l-6 6M16 9l6 6'
      );
    },

    updateAmbience(wind, dawn, time) {
      if (!this.initialized || !this.enabled || !this.ctx || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;
      const absW = Math.min(1.2, Math.abs(wind));
      const gust = 0.5 + 0.3 * Math.sin(time * 0.33) + 0.2 * Math.sin(time * 0.77);
      const modeId = getActiveMorning().id;

      // 4 Sabah Moduna Göre Akustik Kimlik (Kar: bas/yumuşak, Sis: derin, Bahar: canlı yaprak)
      const windFreqMult = modeId === 'kar' ? 0.76 : (modeId === 'sis' ? 0.88 : 1.0);
      const leafMult = modeId === 'kar' ? 0.32 : (modeId === 'bahar' ? 1.45 : 1.0);

      this.windBodyFilter.frequency.setTargetAtTime((155 + absW * 330 + gust * 65) * windFreqMult, now, 0.12);
      this.windBodyGain.gain.setTargetAtTime(0.018 + absW * 0.032, now, 0.15);

      this.windAirFilter.frequency.setTargetAtTime((290 + absW * 510 + gust * 130) * windFreqMult, now, 0.12);
      this.windAirGain.gain.setTargetAtTime(0.006 + absW * 0.036 * gust, now, 0.15);

      this.leafFilter.frequency.setTargetAtTime(2600 + absW * 1250, now, 0.15);
      this.leafGain.gain.setTargetAtTime((0.002 + absW * 0.012) * gust * leafMult, now, 0.15);
    },

    startBowDraw() {
      if (!this.enabled) return;
      this.resume();
      if (!this.ctx) return;

      this.stopBowDraw();
      const now = this.ctx.currentTime;

      const stringOsc = this.ctx.createOscillator();
      const stringFilter = this.ctx.createBiquadFilter();
      const stringGain = this.ctx.createGain();

      stringOsc.type = 'triangle';
      stringOsc.frequency.setValueAtTime(98, now);
      stringOsc.frequency.linearRampToValueAtTime(146.83, now + IDEAL_INHALE);

      stringFilter.type = 'lowpass';
      stringFilter.frequency.value = 380;

      stringGain.gain.setValueAtTime(0.001, now);
      stringGain.gain.linearRampToValueAtTime(0.016, now + 0.8);
      stringGain.gain.linearRampToValueAtTime(0.008, now + 4.5);

      stringOsc.connect(stringFilter);
      stringFilter.connect(stringGain);
      stringGain.connect(this.masterGain);
      stringOsc.start(now);

      const harmGain = this.ctx.createGain();
      harmGain.gain.setValueAtTime(0.0001, now);
      harmGain.connect(this.masterGain);

      const freqs = [293.66, 440.00, 587.33];
      const weights = [1.0, 0.6, 0.35];
      const harmOscs = freqs.map((f, idx) => {
        const o = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o.type = 'sine';
        o.frequency.value = f;
        g.gain.value = weights[idx];
        o.connect(g);
        g.connect(harmGain);
        o.start(now);
        return o;
      });

      this.drawNodes = { stringOsc, stringFilter, stringGain, harmOscs, harmGain, breathSrc: null, breathGain: null };

      // 3) Meditatif Nefes Alış Hava Fısıltısı (450 -> 680 Hz Bandpass Pink Noise)
      if (this.pinkBuffer) {
        const breathSrc = this.ctx.createBufferSource();
        breathSrc.buffer = this.pinkBuffer;
        breathSrc.loop = true;

        const breathFilter = this.ctx.createBiquadFilter();
        breathFilter.type = 'bandpass';
        breathFilter.Q.value = 1.6;
        breathFilter.frequency.setValueAtTime(450, now);
        breathFilter.frequency.linearRampToValueAtTime(680, now + IDEAL_INHALE);

        const breathGain = this.ctx.createGain();
        breathGain.gain.setValueAtTime(0.0001, now);
        breathGain.gain.linearRampToValueAtTime(0.018, now + 0.65);
        breathGain.gain.linearRampToValueAtTime(0.012, now + 2.8);
        breathGain.gain.linearRampToValueAtTime(0, now + 3.45);

        breathSrc.connect(breathFilter);
        breathFilter.connect(breathGain);
        breathGain.connect(this.masterGain);
        breathSrc.start(now);

        this.drawNodes.breathSrc = breathSrc;
        this.drawNodes.breathGain = breathGain;
      }
    },

    updateBowDraw(inhaleSec, breathWin) {
      if (!this.drawNodes || !this.ctx || !this.enabled) return;
      const now = this.ctx.currentTime;
      const closeness = Math.exp(-Math.pow((inhaleSec - IDEAL_INHALE) / (breathWin * 1.15), 2));
      this.drawNodes.harmGain.gain.setTargetAtTime(0.0002 + closeness * 0.028, now, 0.06);

      if (inhaleSec > 4.35) {
        const strainWobble = 152 + Math.sin(inhaleSec * 28) * 14;
        this.drawNodes.stringOsc.frequency.setTargetAtTime(strainWobble, now, 0.03);
        this.drawNodes.stringGain.gain.cancelScheduledValues(now);
        this.drawNodes.stringGain.gain.setTargetAtTime(0.022, now, 0.05);
        if (this.drawNodes.breathGain) {
          this.drawNodes.breathGain.gain.setTargetAtTime(0, now, 0.05);
        }
      }
    },

    playPeakChime() {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.02, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 1.15);
    },

    stopBowDraw() {
      if (!this.drawNodes || !this.ctx) return;
      try {
        const now = this.ctx.currentTime;
        this.drawNodes.stringGain.gain.cancelScheduledValues(now);
        this.drawNodes.stringGain.gain.setTargetAtTime(0.0001, now, 0.04);
        this.drawNodes.harmGain.gain.setTargetAtTime(0.0001, now, 0.05);
        if (this.drawNodes.breathGain && this.drawNodes.breathSrc) {
          this.drawNodes.breathGain.gain.cancelScheduledValues(now);
          this.drawNodes.breathGain.gain.setTargetAtTime(0.0001, now, 0.04);
          this.drawNodes.breathSrc.stop(now + 0.12);
        }
        this.drawNodes.stringOsc.stop(now + 0.12);
        this.drawNodes.harmOscs.forEach(o => o.stop(now + 0.15));
      } catch (e) {}
      this.drawNodes = null;
    },

    playExhale(durationSec = 3.8) {
      if (!this.enabled || !this.ctx || !this.pinkBuffer) return;
      this.stopExhale();
      try {
        const now = this.ctx.currentTime;
        const exSrc = this.ctx.createBufferSource();
        exSrc.buffer = this.pinkBuffer;
        exSrc.loop = true;

        const exFilter = this.ctx.createBiquadFilter();
        exFilter.type = 'bandpass';
        exFilter.Q.value = 1.4;
        exFilter.frequency.setValueAtTime(640, now);
        exFilter.frequency.exponentialRampToValueAtTime(310, now + durationSec);

        const exGain = this.ctx.createGain();
        exGain.gain.setValueAtTime(0.0001, now);
        exGain.gain.linearRampToValueAtTime(0.018, now + 0.25);
        exGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

        exSrc.connect(exFilter);
        exFilter.connect(exGain);
        exGain.connect(this.masterGain);
        exSrc.start(now);
        exSrc.stop(now + durationSec + 0.05);
        this.exhaleNodes = { exSrc, exGain };
        exSrc.onended = () => {
          if (this.exhaleNodes && this.exhaleNodes.exSrc === exSrc) {
            this.exhaleNodes = null;
          }
        };
      } catch (e) {}
    },

    stopExhale() {
      if (!this.exhaleNodes || !this.ctx) return;
      try {
        const now = this.ctx.currentTime;
        this.exhaleNodes.exGain.gain.cancelScheduledValues(now);
        this.exhaleNodes.exGain.gain.setTargetAtTime(0.0001, now, 0.03);
        this.exhaleNodes.exSrc.stop(now + 0.08);
      } catch (e) {}
      this.exhaleNodes = null;
    },

    playRelease(harmony, aimDeg) {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(135 + harmony * 45, now);
      osc.frequency.exponentialRampToValueAtTime(64, now + 0.42);
      gain.gain.setValueAtTime(0.095, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.46);

      const bodyOsc = this.ctx.createOscillator();
      const bodyGain = this.ctx.createGain();
      bodyOsc.type = 'sine';
      bodyOsc.frequency.setValueAtTime(92, now);
      bodyOsc.frequency.exponentialRampToValueAtTime(44, now + 0.08);
      bodyGain.gain.setValueAtTime(0.075, now);
      bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
      bodyOsc.connect(bodyGain);
      bodyGain.connect(this.masterGain);
      bodyOsc.start(now);
      bodyOsc.stop(now + 0.12);

      if (this.whiteBuffer) {
        const whooshSrc = this.ctx.createBufferSource();
        whooshSrc.buffer = this.whiteBuffer;
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        const startFreq = clamp(2100 + (DEFAULT_AIM_DEG - aimDeg) * 35, 1400, 2800);
        bp.frequency.setValueAtTime(startFreq, now);
        bp.frequency.exponentialRampToValueAtTime(480, now + 0.32);
        bp.Q.setValueAtTime(2.2, now);

        const wGain = this.ctx.createGain();
        wGain.gain.setValueAtTime(0.001, now);
        wGain.gain.linearRampToValueAtTime(0.065, now + 0.025);
        wGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

        whooshSrc.connect(bp);
        bp.connect(wGain);
        wGain.connect(this.masterGain);
        whooshSrc.start(now);
        whooshSrc.stop(now + 0.37);
      }

      if (harmony > 0.72) {
        [440, 659.25].forEach((freq, idx) => {
          const chime = this.ctx.createOscillator();
          const cGain = this.ctx.createGain();
          chime.type = 'sine';
          chime.frequency.setValueAtTime(freq, now + 0.04 + idx * 0.03);
          cGain.gain.setValueAtTime(0.019 * harmony, now + 0.04 + idx * 0.03);
          cGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);
          chime.connect(cGain);
          cGain.connect(this.masterGain);
          chime.start(now + 0.04 + idx * 0.03);
          chime.stop(now + 1.5);
        });
      }
    },

    playLand(conquered, isBull, nearStone, stoneFreq = 392.0) {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;

      const thud = this.ctx.createOscillator();
      const thudGain = this.ctx.createGain();
      thud.type = 'sine';
      thud.frequency.setValueAtTime(90, now);
      thud.frequency.exponentialRampToValueAtTime(38, now + 0.11);
      thudGain.gain.setValueAtTime(0.09, now);
      thudGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      thud.connect(thudGain);
      thudGain.connect(this.masterGain);
      thud.start(now);
      thud.stop(now + 0.17);

      if (conquered || nearStone) {
        const drum = this.ctx.createOscillator();
        const kGain = this.ctx.createGain();
        drum.type = 'sine';
        drum.frequency.setValueAtTime(isBull ? 196.0 : 164.81, now);
        drum.frequency.exponentialRampToValueAtTime(146.83, now + 0.07);
        kGain.gain.setValueAtTime(conquered ? 0.08 : 0.05, now);
        kGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
        drum.connect(kGain);
        kGain.connect(this.masterGain);
        drum.start(now);
        drum.stop(now + 0.62);

        const notes = isBull
          ? [stoneFreq, stoneFreq * 1.25, stoneFreq * 1.5, stoneFreq * 2.0]
          : (conquered ? [stoneFreq, stoneFreq * 1.25, stoneFreq * 1.5] : [stoneFreq]);

        notes.forEach((f, idx) => {
          const flute = this.ctx.createOscillator();
          const nGain = this.ctx.createGain();
          flute.type = 'sine';
          const tStart = now + 0.03 + idx * 0.10;
          flute.frequency.setValueAtTime(f, tStart);
          nGain.gain.setValueAtTime(0.0001, tStart);
          nGain.gain.linearRampToValueAtTime(0.026 / (1 + idx * 0.3), tStart + 0.12);
          nGain.gain.exponentialRampToValueAtTime(0.0001, tStart + 2.0);
          flute.connect(nGain);
          nGain.connect(this.birdBus || this.masterGain);
          flute.start(tStart);
          flute.stop(tStart + 2.05);
        });
      }
    },

    playDawnBird() {
      if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;
      const targetBus = this.birdBus || this.masterGain;

      if (Math.random() < 0.36) {
        const pattern = [
          { t: 0.0, d: 0.18, f1: 430, f2: 445 },
          { t: 0.24, d: 0.28, f1: 455, f2: 425 },
          { t: 0.58, d: 0.20, f1: 420, f2: 400 }
        ];
        pattern.forEach(note => {
          const osc = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(note.f1, now + note.t);
          osc.frequency.linearRampToValueAtTime(note.f2, now + note.t + note.d);
          g.gain.setValueAtTime(0.0001, now + note.t);
          g.gain.linearRampToValueAtTime(0.012, now + note.t + 0.04);
          g.gain.exponentialRampToValueAtTime(0.0001, now + note.t + note.d);
          osc.connect(g);
          g.connect(targetBus);
          osc.start(now + note.t);
          osc.stop(now + note.t + note.d + 0.02);
        });
      } else {
        const count = 2 + Math.floor(Math.random() * 2);
        let offset = 0;
        for (let i = 0; i < count; i++) {
          const f1 = 1850 + Math.random() * 750;
          const f2 = f1 + (Math.random() > 0.4 ? 380 : -260);
          const dur = 0.11 + Math.random() * 0.07;

          const osc1 = this.ctx.createOscillator();
          const osc2 = this.ctx.createOscillator();
          const g = this.ctx.createGain();

          osc1.type = 'sine';
          osc2.type = 'triangle';
          osc1.frequency.setValueAtTime(f1, now + offset);
          osc1.frequency.exponentialRampToValueAtTime(f2, now + offset + dur);
          osc2.frequency.setValueAtTime(f1 * 1.5, now + offset);
          osc2.frequency.exponentialRampToValueAtTime(f2 * 1.5, now + offset + dur);

          const g2 = this.ctx.createGain();
          g2.gain.value = 0.18;

          g.gain.setValueAtTime(0.0001, now + offset);
          g.gain.linearRampToValueAtTime(0.013, now + offset + 0.025);
          g.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);

          osc1.connect(g);
          osc2.connect(g2);
          g2.connect(g);
          g.connect(targetBus);

          osc1.start(now + offset);
          osc2.start(now + offset);
          osc1.stop(now + offset + dur + 0.02);
          osc2.stop(now + offset + dur + 0.02);

          offset += dur + 0.04;
        }
      }
    },

    playAimTick(aimDeg) {
      if (!this.enabled || !this.ctx || !this.masterGain || this.ctx.state !== 'running') return;
      const nowMs = performance.now();
      if (nowMs - state.lastAimTickMs < 55) return;
      state.lastAimTickMs = nowMs;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      const freq = 220 + ((aimDeg - 22) / 26) * 140;
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.72, now + 0.032);

      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.011, now + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);

      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.04);
    }
  };

  // --- SES TERCİHİ (ayrı anahtar; okçu defterinin şemasına dokunmaz) ---
  // "Sessiz" seçen oyuncu sayfayı yeniden açtığında beklenmedik ses duymaz.
  const SES_ANAHTARI = 'kiris_ses_v1';
  function sessizSecilmisMi() {
    try {
      return window.localStorage.getItem(SES_ANAHTARI) === '0';
    } catch (e) {
      return false;
    }
  }
  function sesiDegistir() {
    sound.toggle();
    try {
      window.localStorage.setItem(SES_ANAHTARI, sound.enabled ? '1' : '0');
    } catch (e) {
      // Depolama kapalı ya da doluysa tercih yalnız bu oturumda geçerli kalır
    }
  }
  if (sessizSecilmisMi()) sound.toggle();

  soundToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    // Fare/dokunma ile basıldıysa odak düğmede kalmasın; sonraki Boşluk yayı gersin
    if (e.detail > 0) soundToggleBtn.blur();
    sesiDegistir();
  });

  function updateMorningModeUI() {
    const mode = getActiveMorning();
    seasonLabelEl.textContent = mode.name;
    seasonToggleBtn.setAttribute('aria-label', mode.name + translate(": sabah atmosferini değiştir"));
    if (seasonSvgPathEl) {
      if (mode.id === 'sis') {
        seasonSvgPathEl.setAttribute('d', 'M3 10h14M5 14h16M7 18h10');
      } else if (mode.id === 'kar') {
        seasonSvgPathEl.setAttribute('d', 'M12 2v20M4.93 4.93l14.14 14.14M2 12h20M4.93 19.07L19.07 4.93');
      } else if (mode.id === 'bahar') {
        seasonSvgPathEl.setAttribute('d', 'M12 7.5a4.5 4.5 0 1 1 4.5 4.5M12 7.5A4.5 4.5 0 1 0 7.5 12M12 7.5V19');
      } else {
        seasonSvgPathEl.setAttribute('d', 'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z');
      }
    }
  }

  function cycleMorningMode() {
    state.morningIdx = (state.morningIdx + 1) % MORNING_MODES.length;
    updateMorningModeUI();
    defter.data.lastMorningIdx = state.morningIdx;
    defter.save();
  }

  seasonToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (e.detail > 0) seasonToggleBtn.blur();
    cycleMorningMode();
  });

  // --- SAHNE ELEMANLARINI BAŞLAT ---
  function initSceneElements() {
    state.stars = [];
    for (let i = 0; i < 62; i++) {
      state.stars.push({
        x: Math.random(),
        y: Math.random() * 0.48,
        r: 0.6 + Math.random() * 1.35,
        twinkle: Math.random() * Math.PI * 2
      });
    }

    state.bursaLights = [];
    for (let i = 0; i < 46; i++) {
      state.bursaLights.push({
        x: 0.16 + Math.random() * 0.68,
        yOffset: (Math.random() - 0.5) * 18,
        r: 0.9 + Math.random() * 1.3,
        flicker: Math.random() * Math.PI * 2
      });
    }

    state.grassMid = [];
    for (let i = 0; i < 170; i++) {
      state.grassMid.push({
        worldX: 25 + i * 15.5 + (Math.random() * 10 - 5),
        h: 11 + Math.random() * 19,
        phase: Math.random() * Math.PI * 2,
        hasSeed: Math.random() < 0.36,
        flowerType: (i % 7 === 0) ? ((i % 14 === 0) ? 'crocus' : 'poppy') : null
      });
    }

    state.grassFore = [];
    for (let i = 0; i < 72; i++) {
      state.grassFore.push({
        xRatio: i / 72 + (Math.random() * 0.012),
        h: 22 + Math.random() * 28,
        phase: Math.random() * Math.PI * 2
      });
    }

    state.cypressTrees = [
      { x: 0.12, scale: 0.96, layer: 2 },
      { x: 0.145, scale: 0.74, layer: 2 },
      { x: 0.29, scale: 0.84, layer: 2 },
      { x: 0.42, scale: 0.92, layer: 3 },
      { x: 0.44, scale: 0.72, layer: 3 },
      { x: 0.63, scale: 1.08, layer: 3 },
      { x: 0.655, scale: 0.86, layer: 3 },
      { x: 0.82, scale: 0.80, layer: 2 },
      { x: 0.85, scale: 0.94, layer: 3 }
    ];

    state.birdFlocks = [
      {
        baseX: 0.20,
        baseY: 0.31,
        speed: 0.011,
        birds: [
          { dx: 0, dy: 0, span: 7, phase: 0 },
          { dx: -14, dy: -6, span: 6, phase: 0.8 },
          { dx: -27, dy: -12, span: 5.5, phase: 1.6 },
          { dx: -12, dy: 7, span: 6, phase: 2.3 },
          { dx: -25, dy: 14, span: 5, phase: 3.1 }
        ]
      },
      {
        baseX: 0.66,
        baseY: 0.25,
        speed: 0.0085,
        birds: [
          { dx: 0, dy: 0, span: 6, phase: 1.2 },
          { dx: -11, dy: -5, span: 5, phase: 2.0 },
          { dx: -10, dy: 6, span: 5, phase: 2.9 }
        ]
      }
    ];

    state.windStreaks = [];
    for (let i = 0; i < 12; i++) {
      state.windStreaks.push({
        x: Math.random(),
        y: 0.36 + Math.random() * 0.36,
        len: 45 + Math.random() * 65,
        speed: 0.08 + Math.random() * 0.10,
        phase: Math.random() * Math.PI * 2
      });
    }

    state.pollen = [];
    for (let i = 0; i < 36; i++) {
      state.pollen.push({
        x: Math.random(),
        y: Math.random(),
        r: 0.9 + Math.random() * 1.6,
        speedX: 0.005 + Math.random() * 0.009,
        speedY: 0.012 + Math.random() * 0.018,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    state.width = window.innerWidth;
    state.height = window.innerHeight;
    canvas.width = Math.round(state.width * dpr);
    canvas.height = Math.round(state.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    canvas.style.transformOrigin = `${getArcherWorldX()}px ${getGroundY(getArcherWorldX()) - 44}px`;
    if (endModalEl.classList.contains('visible')) {
      drawValleySummaryMap();
    }
  }

  window.addEventListener('resize', resize);

  // --- UI VE KADEMELİ HEDEF GÜNCELLEMELERİ ---
  function renderQuiverUI() {
    quiverDotsEl.innerHTML = '';
    for (let i = 0; i < TOTAL_ARROWS; i++) {
      const dot = document.createElement('span');
      dot.className = 'q-dot';
      if (i < state.arrowIndex) {
        dot.classList.add('active');
      } else if (i === state.arrowIndex && state.phase !== 'DONE') {
        dot.classList.add('current');
      }
      quiverDotsEl.appendChild(dot);
    }
    const shownIdx = Math.min(state.arrowIndex + 1, TOTAL_ARROWS);
    arrowCountTextEl.textContent = `${shownIdx} / ${TOTAL_ARROWS}`;

    const targetStone = getActiveTargetStone();
    if (state.conqueredCount >= STONES.length) {
      targetStoneTextEl.textContent = translate("5/5 taş tamam!");
      targetTierTagEl.textContent = translate("Tam isabet için at");
    } else {
      targetStoneTextEl.textContent = translate("Hedef: {0} ({1} gez)", [targetStone.name, targetStone.gez]);
      targetTierTagEl.textContent = translate("±{0} gez{1}", [targetStone.tolerance, targetStone.blindWind ? translate(" • ipucusuz") : '']);
    }
    conqueredBadgeEl.textContent = translate("{0} / {1} Taş", [state.conqueredCount, STONES.length]);

    if (state.harmonyStreak >= 2) {
      streakBadgeEl.textContent = translate("Ahenk x{0}", [state.harmonyStreak]);
      streakBadgeEl.classList.add('visible');
    } else {
      streakBadgeEl.classList.remove('visible');
    }

    updateMorningModeUI();
  }

  function updateWindUI() {
    const absW = Math.abs(state.wind);
    const isEast = state.wind >= 0;
    if (state.lastWindEastCache !== isEast) {
      state.lastWindEastCache = isEast;
      windSvgEl.style.transform = isEast ? 'rotate(0deg)' : 'rotate(180deg)';
    }

    const tStone = getActiveTargetStone();
    const estDrift = Math.round(state.wind * (tStone.windMult || 1.0) * 28);
    const driftStr = Math.abs(estDrift) >= 4 ? ` (${estDrift > 0 ? '+' : ''}${estDrift}g)` : '';

    let name = translate("Sakin");
    if (absW > 0.52) name = isEast ? translate("Sert Poyraz") : translate("Sert Lodos");
    else if (absW > 0.24) name = isEast ? translate("Poyraz") : translate("Lodos");
    else if (absW > 0.10) name = isEast ? translate("Doğu Hafif") : translate("Batı Hafif");
    const drift = name === translate("Sakin") ? '' : driftStr;
    const label = name + drift;

    if (state.lastWindLabelCache !== label) {
      state.lastWindLabelCache = label;
      windTextEl.textContent = name;
      windDriftEl.textContent = drift;
    }
  }

  function pickNextWind() {
    const tierScale = 0.55 + state.activeTargetIdx * 0.22;
    const raw = (Math.random() * 1.4 - 0.65) * tierScale;
    state.baseWind = clamp(raw, -0.95, 0.95);
    state.targetWind = state.baseWind;
  }

  // --- KOORDİNAT VE ARAZİ ---
  function getArcherWorldX() {
    return clamp(state.width * 0.125, 70, 134);
  }

  function gezToWorldX(gez) {
    return getArcherWorldX() + gez * 2.45;
  }

  function worldXToGez(wx) {
    return Math.max(0, Math.round((wx - getArcherWorldX()) / 2.45));
  }

  function getGroundY(worldX) {
    const isShort = state.height < 520;
    const baseH = state.height * (isShort ? 0.735 : 0.795);
    const archerX = getArcherWorldX();
    const hillOffset = Math.max(0, 1 - Math.max(0, worldX - archerX) / 365) * (isShort ? 26 : 40);
    const wave = Math.sin(worldX * 0.0042) * 8 + Math.cos(worldX * 0.0105) * 4;
    return baseH - hillOffset + wave;
  }

  // --- NEFES, NİŞAN VE OK ATIŞ MEKANİĞİ ---
  function startInhale(clientY = null) {
    if (state.phase === 'DONE' || state.phase === 'FLIGHT') return;
    state.phase = 'INHALE';
    state.hasInteractedOnce = true;
    state.inhaleStart = performance.now();
    state.inhaleDuration = 0;
    state.settleElapsed = 0;
    state.targetCameraX = 0;
    state.peakChimePlayed = false;
    state.tremorDeg = 0;
    state.strainAmount = 0;
    state.inhaleFromKeyboard = clientY === null;
    if (clientY === null) state.activePointerType = 'mouse';

    if (clientY !== null) {
      state.grabStartY = clientY;
      state.grabStartAim = state.targetAimDeg;
    } else {
      state.grabStartY = null;
    }

    const tStone = getActiveTargetStone();
    sound.startBowDraw();
    setGuideMain(translate("Nefes alınıyor... (0.0 / 4.0 sn) • {0}° açı", [Math.round(state.aimAngleDeg)]));
    setGuideSub(tStone.blindWind
      ? translate("{0} (±{1} gez) • Terazi rüzgârsız mesafeyi verir, rüzgâr payını ekle!", [tStone.tier, tStone.tolerance])
      : translate("{0} (±{1} gez) • Hedef: {2} ({3} gez)", [tStone.tier, tStone.tolerance, tStone.name, tStone.gez]));
  }

  function cancelInhale(reasonText = null) {
    if (state.phase !== 'INHALE') return;
    sound.stopBowDraw();
    guideCardEl.classList.remove('golden', 'strain');
    state.phase = 'IDLE';
    state.inhaleDuration = 0;
    state.tremorDeg = 0;
    state.strainAmount = 0;
    state.activePointerId = null;
    state.grabStartY = null;
    const tStone = getActiveTargetStone();
    setGuideMain(reasonText || translate("Yay indirildi • Hedef: {0} ({1} gez • ±{2} gez)", [tStone.name, tStone.gez, tStone.tolerance]));
    setGuideSub(translate("Hazır olduğunda basılı tut ve 4.0 sn sakin nefesle ger"));
    announce(guideMainCache);
  }

  function releaseArrow() {
    if (state.phase !== 'INHALE') return;
    if (state.inhaleDuration < 0.18) {
      cancelInhale();
      return;
    }
    sound.stopBowDraw();
    guideCardEl.classList.remove('golden', 'strain');

    const tStone = getActiveTargetStone();
    const pullSec = Math.max(0.25, state.inhaleDuration);
    const diff = Math.abs(pullSec - IDEAL_INHALE);
    const sigma = (tStone.breathWin || 0.45) * 2.2;
    const harmony = Math.max(0.15, Math.exp(-(diff * diff) / (sigma * sigma)));

    if (harmony >= 0.74 && pullSec <= 4.38) {
      state.harmonyStreak++;
      state.maxStreak = Math.max(state.maxStreak, state.harmonyStreak);
    } else {
      state.harmonyStreak = 0;
    }

    const effectiveAimDeg = clamp(state.aimAngleDeg + state.tremorDeg, 22, 50);
    const angleRad = (effectiveAimDeg * Math.PI) / 180;
    const idealRad = (DEFAULT_AIM_DEG * Math.PI) / 180;

    sound.playRelease(harmony, effectiveAimDeg);
    haptics.pulse(18);
    state.stringVibTime = 0;
    state.recoilOffset = 1.0; // Fiziksel yay geri tepme hissi

    const metrics = computeShotMetrics(pullSec, effectiveAimDeg, harmony, true);
    const finalGez = metrics.finalGez;

    const startX = getArcherWorldX() + 20;
    const startY = getGroundY(startX) - 52;
    const endX = gezToWorldX(finalGez);
    const endY = getGroundY(endX);

    const baseFlight = prefersReducedMotion ? 1.8 : IDEAL_EXHALE;
    const flightDuration = baseFlight * clamp(Math.sin(angleRad) / Math.sin(idealRad), 0.85, 1.15);
    sound.playExhale(flightDuration);

    state.activeArrow = {
      startX,
      startY,
      endX,
      endY,
      x: startX,
      y: startY,
      angle: -angleRad,
      aimDeg: effectiveAimDeg,
      angleRad,
      flightDuration,
      elapsed: 0,
      gez: finalGez,
      windDriftGez: metrics.windDriftGez,
      harmony,
      pullSec,
      overdrawn: pullSec > 4.35,
      isAhenk: state.harmonyStreak >= 2,
      startledTreeSet: new Set(),
      trail: []
    };

    state.tremorDeg = 0;
    state.strainAmount = 0;
    state.phase = 'FLIGHT';
    renderQuiverUI();
    setGuideMain(translate("Nefes veriliyor... (4.0 sn)"));
    setGuideSub(translate("Ok {0}° açıyla Uludağ vadisinde süzülüyor", [Math.round(effectiveAimDeg)]));
  }

  function completeShot(arrow) {
    const targetStone = getActiveTargetStone();
    let nearestStone = null;
    let minStoneDiff = Infinity;
    for (const st of STONES) {
      const d = Math.abs(st.gez - arrow.gez);
      if (d < minStoneDiff) {
        minStoneDiff = d;
        nearestStone = st;
      }
    }

    let newlyConqueredStone = null;
    let isBullHit = false;
    const targetDiff = Math.abs(targetStone.gez - arrow.gez);

    if (!targetStone.conquered && targetDiff <= targetStone.tolerance) {
      targetStone.conquered = true;
      newlyConqueredStone = targetStone;
      if (targetDiff <= BULL_TOLERANCE_GEZ) {
        targetStone.bull = true;
        isBullHit = true;
        state.bullCount++;
      }
    } else if (nearestStone && !nearestStone.conquered && minStoneDiff <= nearestStone.tolerance * 0.85) {
      nearestStone.conquered = true;
      newlyConqueredStone = nearestStone;
      if (minStoneDiff <= BULL_TOLERANCE_GEZ) {
        nearestStone.bull = true;
        isBullHit = true;
        state.bullCount++;
      }
    } else if (nearestStone && nearestStone.conquered && minStoneDiff <= BULL_TOLERANCE_GEZ && !nearestStone.bull) {
      nearestStone.bull = true;
      isBullHit = true;
      state.bullCount++;
    }

    if (newlyConqueredStone) {
      state.conqueredCount = STONES.filter(s => s.conquered).length;
      haptics.pulse([20, 45, 30]);
      const nextIdx = STONES.findIndex(s => !s.conquered);
      if (nextIdx !== -1) {
        state.activeTargetIdx = nextIdx;
        if (nextIdx <= 1) {
          state.targetAimDeg = STONES[nextIdx].hintDeg;
        }
      }

      state.floatingBanners.push({
        x: gezToWorldX(newlyConqueredStone.gez),
        y: getGroundY(gezToWorldX(newlyConqueredStone.gez)) - newlyConqueredStone.height - 26,
        get text() { return isBullHit ? translate("★ TAM İSABET • {0}!", [newlyConqueredStone.name]) : translate("{0} vuruldu!", [newlyConqueredStone.name]); },
        get sub() { return translate("{0} gez (±{1} gez fark){2}", [arrow.gez, Math.abs(newlyConqueredStone.gez - arrow.gez), state.harmonyStreak >= 2 ? translate(" • Ahenk x{0}", [state.harmonyStreak]) : '']); },
        isBull: isBullHit,
        elapsed: 0,
        duration: 2.5
      });
    }

    // Kendi Baş Mesafe Rekorunu Aştığında Sakin Kutlama
    if (arrow.gez > state.sessionStartBestGez && state.sessionStartBestGez >= 300) {
      state.sessionStartBestGez = arrow.gez;
      const bannerOffsetY = newlyConqueredStone ? 54 : 26;
      state.floatingBanners.push({
        x: arrow.endX,
        y: arrow.endY - bannerOffsetY,
        get text() { return translate("Yeni en iyi atışın! • {0} gez", [arrow.gez]); },
        get sub() { return translate("Okçu Defteri güncellendi"); },
        isBull: true,
        elapsed: 0,
        duration: 2.4
      });
    }

    const nearHit = nearestStone ? minStoneDiff <= nearestStone.tolerance : false;
    sound.playLand(Boolean(newlyConqueredStone), isBullHit, nearHit, nearestStone ? nearestStone.freq : 392.0);

    const landAngle = clamp(0.42 + (arrow.aimDeg - 32) * 0.012, 0.36, 0.74);
    state.landedArrows.push({
      x: arrow.endX,
      y: arrow.endY,
      angle: landAngle,
      gez: arrow.gez,
      harmony: arrow.harmony,
      nearHit: nearHit || Boolean(newlyConqueredStone),
      isBull: isBullHit,
      landedAt: state.time
    });

    const dustParticles = [];
    if (!prefersReducedMotion) {
      const pCount = isBullHit ? 20 : (newlyConqueredStone ? 14 : 8);
      for (let i = 0; i < pCount; i++) {
        dustParticles.push({
          vx: (Math.random() - 0.45 + state.wind * 0.5) * (newlyConqueredStone ? 46 : 26),
          vy: -(16 + Math.random() * (newlyConqueredStone ? 40 : 22)),
          r: 1.3 + Math.random() * 1.9
        });
      }
    }
    state.landingEffects.push({
      x: arrow.endX,
      y: arrow.endY,
      topX: newlyConqueredStone ? gezToWorldX(newlyConqueredStone.gez) : null,
      topY: newlyConqueredStone ? (getGroundY(gezToWorldX(newlyConqueredStone.gez)) - newlyConqueredStone.height - 5) : null,
      elapsed: 0,
      duration: newlyConqueredStone ? 1.8 : 1.3,
      maxR: isBullHit ? 88 : (newlyConqueredStone ? 68 : (nearHit ? 48 : 28)),
      gold: nearHit || Boolean(newlyConqueredStone),
      conquered: Boolean(newlyConqueredStone),
      isBull: isBullHit,
      modeId: getActiveMorning().id,
      dust: dustParticles
    });

    state.lastShot = {
      gez: arrow.gez,
      aimDeg: arrow.aimDeg,
      pullSec: arrow.pullSec,
      windDriftGez: arrow.windDriftGez || 0,
      pureGez: Math.round(arrow.gez - (arrow.windDriftGez || 0))
    };

    state.shots.push({
      gez: arrow.gez,
      harmony: arrow.harmony,
      pullSec: arrow.pullSec,
      aimDeg: arrow.aimDeg,
      windDriftGez: arrow.windDriftGez || 0,
      get nearStone() { return nearHit ? nearestStone.name : null; },
      get conquered() { return newlyConqueredStone ? newlyConqueredStone.name : null; },
      bull: isBullHit
    });

    const harmonyPct = Math.round(arrow.harmony * 100);
    if (newlyConqueredStone) {
      const nextStone = getActiveTargetStone();
      const prefix = isBullHit ? translate("★ Tam isabet! ") : '';
      setGuideMain(translate("{0}{1} vuruldu ({2} gez • %{3} uyum)", [prefix, newlyConqueredStone.name, arrow.gez, harmonyPct]));
      setGuideSub(state.conqueredCount < STONES.length
        ? translate("Yeni Hedef: {0} ({1} gez • ±{2} gez){3}", [nextStone.name, nextStone.gez, nextStone.tolerance, nextStone.blindWind ? translate(" • Rüzgâr telafisine dikkat!") : ''])
        : translate("Beş nişan taşının tamamı vuruldu!"));
    } else {
      const delta = arrow.gez - targetStone.gez;
      const absDelta = Math.abs(delta);
      let advice = '';
      if (arrow.overdrawn) {
        advice = translate("Yayı 4.3 sn'den fazla tutunca kol titredi; tam 4.0 sn'de bırak");
      } else if (arrow.pullSec < 3.3) {
        advice = translate("Erken bıraktın; 4.0 sn tam nefes mesafeyi dengeler");
      } else if (targetStone.blindWind && Math.abs(arrow.windDriftGez) >= 12) {
        const wDir = arrow.windDriftGez > 0 ? translate("+{0} gez ileri itti", [arrow.windDriftGez]) : translate("{0} gez kısalttı", [arrow.windDriftGez]);
        advice = translate("Rüzgâr oku {0}; açıyı buna göre {1}", [wDir, delta < 0 ? translate("yükselt") : translate("düşür")]);
      } else if (delta < -12) {
        advice = translate("{0} (±{1} gez) için açıyı yükselt", [targetStone.name, targetStone.tolerance]);
      } else if (delta > 12) {
        advice = translate("{0} (±{1} gez) için açıyı düşür", [targetStone.name, targetStone.tolerance]);
      } else {
        advice = translate("Taş sınırına çok yaklaştın (±{0} gez gerekiyor)", [targetStone.tolerance]);
      }
      const driftInfo = (targetStone.blindWind || Math.abs(arrow.windDriftGez || 0) >= 8)
        ? translate("{0}g {1}{2}g rüzgâr • ", [state.lastShot.pureGez, arrow.windDriftGez >= 0 ? '+' : '', arrow.windDriftGez])
        : '';
      setGuideMain(translate("{0} gez • Hedefe {1} gez {2} (Kabul: ±{3} gez)", [arrow.gez, absDelta, delta < 0 ? translate("kısa") : translate("uzun"), targetStone.tolerance]));
      setGuideSub(`${driftInfo}${advice}`);
    }

    announce(`${guideMainCache}. ${guideSubCache}`);

    state.arrowIndex++;
    state.targetDawn = state.arrowIndex / TOTAL_ARROWS;
    renderQuiverUI();
    pickNextWind();

    if (state.arrowIndex >= TOTAL_ARROWS) {
      state.phase = 'DONE';
      // Son okun sonucu okunacak kadar görünsün; yeni gün başlarsa bu zamanlayıcı iptal edilir
      endModalTimer = setTimeout(showEndOfDayModal, 1800);
    } else {
      state.phase = 'SETTLE';
      state.settleElapsed = 0;
    }
  }

  // --- "GÜN TAMAM" BİTİŞ EKRANI VE VADİ HARİTASI ---
  let endModalTimer = null;
  let lastInputWasKeyboard = false;

  function drawValleySummaryMap() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = valleyMapCanvas.getBoundingClientRect();
    const w = Math.max(260, rect.width || 400);
    const h = Math.max(62, Math.round(rect.height) || 92);
    valleyMapCanvas.width = w * dpr;
    valleyMapCanvas.height = h * dpr;
    mapCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    mapCtx.clearRect(0, 0, w, h);

    const padL = 22;
    const padR = 20;
    const minG = 160;
    const maxG = 920;
    const gToX = (g) => padL + ((g - minG) / (maxG - minG)) * (w - padL - padR);
    const groundY = (g) => {
      const t = (g - minG) / (maxG - minG);
      return h * 0.73 - Math.max(0, 1 - t * 3.2) * 15 + Math.sin(t * Math.PI * 2.5) * 3;
    };

    mapCtx.fillStyle = 'rgba(20, 35, 70, 0.58)';
    mapCtx.beginPath();
    mapCtx.moveTo(padL, h);
    for (let g = minG; g <= maxG; g += 20) {
      mapCtx.lineTo(gToX(g), groundY(g));
    }
    mapCtx.lineTo(w - padR, h);
    mapCtx.closePath();
    mapCtx.fill();

    mapCtx.strokeStyle = 'rgba(92, 135, 255, 0.45)';
    mapCtx.lineWidth = 1.4;
    mapCtx.beginPath();
    for (let g = minG; g <= maxG; g += 20) {
      const x = gToX(g);
      const y = groundY(g);
      if (g === minG) mapCtx.moveTo(x, y);
      else mapCtx.lineTo(x, y);
    }
    mapCtx.stroke();

    STONES.forEach((st, idx) => {
      const sx = gToX(st.gez);
      const sy = groundY(st.gez);
      const isSel = state.selectedModalStoneIdx === idx;
      const strokeCol = st.bull ? '#7ef0e6' : (st.conquered ? '#ffbe6b' : (isSel ? '#5c87ff' : 'rgba(182, 196, 228, 0.38)'));

      if (isSel) {
        // Seçili taşın kabul mesafe bandı (±tolerance) ve ±7g Tam isabet çekirdek şeridi (Adım 37)
        const xTol1 = gToX(clamp(st.gez - st.tolerance, minG, maxG));
        const xTol2 = gToX(clamp(st.gez + st.tolerance, minG, maxG));
        const xBull1 = gToX(clamp(st.gez - BULL_TOLERANCE_GEZ, minG, maxG));
        const xBull2 = gToX(clamp(st.gez + BULL_TOLERANCE_GEZ, minG, maxG));
        const bandW = Math.max(4, xTol2 - xTol1);
        const muhW = Math.max(2, xBull2 - xBull1);

        mapCtx.save();
        mapCtx.fillStyle = 'rgba(255, 190, 107, 0.16)';
        mapCtx.fillRect(xTol1, sy - 9, bandW, 13);
        mapCtx.fillStyle = 'rgba(126, 240, 230, 0.30)';
        mapCtx.fillRect(xBull1, sy - 9, muhW, 13);

        mapCtx.strokeStyle = 'rgba(255, 190, 107, 0.65)';
        mapCtx.lineWidth = 1.0;
        mapCtx.beginPath();
        mapCtx.moveTo(xTol1, sy - 9);
        mapCtx.lineTo(xTol1, sy + 4);
        mapCtx.moveTo(xTol2, sy - 9);
        mapCtx.lineTo(xTol2, sy + 4);
        mapCtx.stroke();

        mapCtx.fillStyle = '#ffd49e';
        mapCtx.font = '600 8px -apple-system, BlinkMacSystemFont, sans-serif';
        mapCtx.textAlign = 'center';
        mapCtx.fillText(`±${st.tolerance}g`, sx, Math.max(10, sy - 23));
        mapCtx.restore();

        mapCtx.strokeStyle = 'rgba(255, 190, 107, 0.55)';
        mapCtx.lineWidth = 1.3;
        mapCtx.beginPath();
        mapCtx.arc(sx, sy - 10, 11, 0, Math.PI * 2);
        mapCtx.stroke();
      }

      mapCtx.strokeStyle = strokeCol;
      mapCtx.lineWidth = (st.conquered || isSel) ? 2.2 : 1.4;
      mapCtx.beginPath();
      mapCtx.moveTo(sx, sy);
      mapCtx.lineTo(sx, sy - 15);
      mapCtx.stroke();

      // 5 Özgün Minyatür Taş Başlığı (sivri, yuvarlak, lale, kubbe, zirve)
      mapCtx.fillStyle = strokeCol;
      mapCtx.beginPath();
      if (st.cap === 'yuvarlak') {
        mapCtx.arc(sx, sy - 17.5, 2.4, 0, Math.PI * 2);
      } else if (st.cap === 'lale') {
        mapCtx.moveTo(sx - 2.3, sy - 15);
        mapCtx.quadraticCurveTo(sx - 2.6, sy - 18.5, sx, sy - 20.5);
        mapCtx.quadraticCurveTo(sx + 2.6, sy - 18.5, sx + 2.3, sy - 15);
        mapCtx.closePath();
      } else if (st.cap === 'kubbe') {
        mapCtx.arc(sx, sy - 15.5, 2.6, Math.PI, 0);
        mapCtx.closePath();
      } else if (st.cap === 'zirve') {
        mapCtx.arc(sx, sy - 18, 2.4, 0, Math.PI * 2);
      } else {
        // sivri
        mapCtx.moveTo(sx - 1.9, sy - 15);
        mapCtx.lineTo(sx - 1.4, sy - 19.5);
        mapCtx.quadraticCurveTo(sx, sy - 20.8, sx + 1.4, sy - 19.5);
        mapCtx.lineTo(sx + 1.9, sy - 15);
        mapCtx.closePath();
      }
      mapCtx.fill();

      mapCtx.fillStyle = (st.conquered || isSel) ? '#ffd49e' : 'rgba(182, 196, 228, 0.72)';
      mapCtx.font = `${isSel ? '700' : '600'} 9px -apple-system, BlinkMacSystemFont, sans-serif`;
      mapCtx.textAlign = 'center';
      mapCtx.fillText(st.gez, sx, h - 5);
    });

    // Defterdeki Baş Mesafe İzi
    if (defter.data.bestGez >= 300) {
      const bx = gToX(clamp(defter.data.bestGez, minG, maxG));
      const by = groundY(clamp(defter.data.bestGez, minG, maxG));
      mapCtx.save();
      mapCtx.strokeStyle = 'rgba(255, 190, 107, 0.45)';
      mapCtx.lineWidth = 1.1;
      mapCtx.setLineDash([2, 2]);
      mapCtx.beginPath();
      mapCtx.moveTo(bx, by);
      mapCtx.lineTo(bx, by - 22);
      mapCtx.stroke();
      mapCtx.restore();
    }

    const maxShotGez = state.shots.reduce((m, s) => Math.max(m, s.gez), 0);
    const startX = padL - 6;
    const startGroundY = groundY(minG);
    const startY = startGroundY - 6;
    const arcLift = Math.min(28, h * 0.27);

    // Sol baştaki atış tepesinde minyatür Okçu / Yay ikonu ve 160 başlangıç ölçeği (Adım 43)
    mapCtx.save();
    mapCtx.strokeStyle = '#ffbe6b';
    mapCtx.lineWidth = 1.4;
    mapCtx.beginPath();
    mapCtx.moveTo(startX, startGroundY);
    mapCtx.lineTo(startX, startGroundY - 8.5);
    mapCtx.stroke();
    mapCtx.fillStyle = '#ffbe6b';
    mapCtx.beginPath();
    mapCtx.arc(startX, startGroundY - 10.2, 1.5, 0, Math.PI * 2);
    mapCtx.fill();
    mapCtx.strokeStyle = '#f47b3e';
    mapCtx.lineWidth = 1.25;
    mapCtx.beginPath();
    mapCtx.arc(startX + 1.8, startGroundY - 6.2, 3.8, -Math.PI * 0.42, Math.PI * 0.42);
    mapCtx.stroke();

    mapCtx.fillStyle = 'rgba(182, 196, 228, 0.56)';
    mapCtx.font = '600 8.5px -apple-system, BlinkMacSystemFont, sans-serif';
    mapCtx.textAlign = 'center';
    mapCtx.fillText(minG, gToX(minG), h - 5);
    mapCtx.restore();

    // Seçili taşa en yakın okun indeksini bul
    let closestShotIdx = -1;
    if (state.selectedModalStoneIdx !== null && state.shots.length > 0) {
      const selGez = STONES[state.selectedModalStoneIdx].gez;
      let minD = Infinity;
      state.shots.forEach((s, i) => {
        const d = Math.abs(s.gez - selGez);
        if (d < minD) {
          minD = d;
          closestShotIdx = i;
        }
      });
    }

    // 1. Katman: İkincil okların ince parabol izleri
    const activeShotIdx = state.hoveredModalShotIdx !== null ? state.hoveredModalShotIdx : state.selectedModalShotIdx;
    state.shots.forEach((s, i) => {
      const isBest = s.gez === maxShotGez;
      const isClosestToSel = i === closestShotIdx;
      const isShotSel = i === activeShotIdx;
      if (isBest || s.bull || isClosestToSel || isShotSel) return;

      const tx = gToX(s.gez);
      const ty = groundY(s.gez);
      mapCtx.strokeStyle = s.conquered ? 'rgba(255, 190, 107, 0.34)' : 'rgba(92, 135, 255, 0.18)';
      mapCtx.lineWidth = s.conquered ? 1.25 : 0.95;
      mapCtx.beginPath();
      mapCtx.moveTo(startX, startY);
      mapCtx.quadraticCurveTo((startX + tx) * 0.5, Math.max(11, Math.min(startY, ty) - arcLift * 0.86), tx, ty);
      mapCtx.stroke();

      mapCtx.fillStyle = s.conquered ? '#ffbe6b' : (s.harmony >= 0.72 ? '#2aa198' : '#5c87ff');
      mapCtx.beginPath();
      mapCtx.arc(tx, ty, 2.3, 0, Math.PI * 2);
      mapCtx.fill();
    });

    // 2. Katman: Öne çıkan oklar (Baş atış, Tam isabet, seçili taşa en yakın ok veya incelenen ok)
    state.shots.forEach((s, i) => {
      const isBest = s.gez === maxShotGez;
      const isClosestToSel = i === closestShotIdx;
      const isShotSel = i === activeShotIdx;
      if (!isBest && !s.bull && !isClosestToSel && !isShotSel) return;

      const tx = gToX(s.gez);
      const ty = groundY(s.gez);
      const apexX = (startX + tx) * 0.5;
      const apexY = Math.max(10, Math.min(startY, ty) - arcLift);

      mapCtx.strokeStyle = isShotSel
        ? 'rgba(126, 240, 230, 0.95)'
        : (s.bull
          ? 'rgba(126, 240, 230, 0.88)'
          : (isClosestToSel ? 'rgba(255, 212, 158, 0.86)' : 'rgba(255, 190, 107, 0.82)'));
      mapCtx.lineWidth = (isShotSel || s.bull || isBest) ? 2.15 : 1.75;
      mapCtx.beginPath();
      mapCtx.moveTo(startX, startY);
      mapCtx.quadraticCurveTo(apexX, apexY, tx, ty);
      mapCtx.stroke();

      mapCtx.fillStyle = (isShotSel || s.bull) ? '#7ef0e6' : '#ffbe6b';
      mapCtx.beginPath();
      mapCtx.arc(tx, ty, (isShotSel || s.bull || isBest) ? 4.1 : 3.4, 0, Math.PI * 2);
      mapCtx.fill();

      if (isShotSel) {
        mapCtx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
        mapCtx.lineWidth = 1.1;
        mapCtx.beginPath();
        mapCtx.arc(tx, ty, 6.4, 0, Math.PI * 2);
        mapCtx.stroke();
      }

      if (isShotSel || isBest) {
        const lbl = isShotSel ? `#${i + 1} • ${s.gez}g` : `${s.bull ? '★ ' : ''}${s.gez}g`;
        mapCtx.font = '700 9px -apple-system, BlinkMacSystemFont, sans-serif';
        const nearStoneOnMap = STONES.some(st => Math.abs(gToX(st.gez) - tx) < 17);
        const lx = clamp(tx, padL + 24, w - padR - 24);
        const ly = Math.max(11, ty - (nearStoneOnMap ? 24 : 18));
        const tw = Math.ceil(mapCtx.measureText(lbl).width) + 8;

        mapCtx.fillStyle = 'rgba(6, 10, 20, 0.82)';
        mapCtx.fillRect(lx - tw / 2, ly - 8.5, tw, 11);

        mapCtx.fillStyle = (isShotSel || s.bull) ? '#7ef0e6' : '#ffd49e';
        mapCtx.textAlign = 'center';
        mapCtx.fillText(lbl, lx, ly);
      }
    });

    // Seçili Taş ile En Yakın Ok Arasında Uzamsal Fark Köprüsü (Δg - Adım 40)
    if (state.selectedModalStoneIdx !== null && closestShotIdx !== -1 && state.shots[closestShotIdx]) {
      const selStone = STONES[state.selectedModalStoneIdx];
      const cShot = state.shots[closestShotIdx];
      const sx = gToX(selStone.gez);
      const tx = gToX(cShot.gez);
      const delta = cShot.gez - selStone.gez;
      const absD = Math.abs(delta);
      const bridgeY = Math.min(groundY(selStone.gez), groundY(cShot.gez)) + 10;

      mapCtx.save();
      if (absD >= 2 && Math.abs(tx - sx) >= 8) {
        mapCtx.strokeStyle = 'rgba(255, 212, 158, 0.65)';
        mapCtx.lineWidth = 1.1;
        mapCtx.setLineDash([2.5, 2.5]);
        mapCtx.beginPath();
        mapCtx.moveTo(tx, bridgeY);
        mapCtx.lineTo(sx, bridgeY);
        mapCtx.stroke();
        mapCtx.setLineDash([]);
      }
      const dLbl = absD === 0 ? translate("★ Tam") : `${delta > 0 ? '+' : ''}${delta}g`;
      mapCtx.font = '700 8.5px -apple-system, BlinkMacSystemFont, sans-serif';
      const midX = clamp((tx + sx) * 0.5, padL + 18, w - padR - 18);
      const dW = Math.ceil(mapCtx.measureText(dLbl).width) + 6;
      mapCtx.fillStyle = 'rgba(6, 10, 20, 0.86)';
      mapCtx.fillRect(midX - dW / 2, bridgeY - 5, dW, 10);
      mapCtx.fillStyle = absD <= selStone.tolerance ? '#7ef0e6' : '#ffd49e';
      mapCtx.textAlign = 'center';
      mapCtx.fillText(dLbl, midX, bridgeY + 3);
      mapCtx.restore();
    }

    // Sağ üst köşede etkileşim & klavye mikro ipucu (Adım 31 & 34)
    mapCtx.save();
    mapCtx.font = '600 8.5px -apple-system, BlinkMacSystemFont, sans-serif';
    mapCtx.textAlign = 'right';
    const hasActiveSel = activeShotIdx !== null || state.selectedModalStoneIdx !== null;
    mapCtx.fillStyle = hasActiveSel ? '#ffd49e' : 'rgba(182, 196, 228, 0.58)';
    const hintText = activeShotIdx !== null
      ? translate("Seçili: {0}. Ok ({1}g) · Temizle ×", [activeShotIdx + 1, state.shots[activeShotIdx].gez])
      : (state.selectedModalStoneIdx !== null
        ? translate("Seçili: {0} · Temizle ×", [STONES[state.selectedModalStoneIdx].name])
        : translate("Taş veya ok seç · ←/→ · 1–0"));
    mapCtx.fillText(hintText, w - 8, 11);
    mapCtx.restore();
  }

  function formatShotTelemetry(idx) {
    const s = state.shots[idx];
    if (!s) return state.defaultModalReflection;
    const hPct = Math.round(s.harmony * 100);
    const wDrift = s.windDriftGez || 0;
    const wStr = Math.abs(wDrift) >= 4 ? translate(" • Rüzgâr {0}{1}g", [wDrift > 0 ? '+' : '', wDrift]) : '';
    const hitStr = s.bull ? ` • ★ ${s.conquered || s.nearStone}` : (s.conquered ? ` • ✓ ${s.conquered}` : '');
    return translate("“{0}. Ok: {1}° açı • {2} sn nefes (%{3} uyum) • {4} gez{5}{6}.”", [idx + 1, Math.round(s.aimDeg), s.pullSec.toFixed(1), hPct, s.gez, wStr, hitStr]);
  }

  function updateModalReflectionText() {
    const activeShotIdx = state.hoveredModalShotIdx !== null ? state.hoveredModalShotIdx : state.selectedModalShotIdx;
    if (activeShotIdx !== null && state.shots[activeShotIdx]) {
      endReflectionEl.textContent = formatShotTelemetry(activeShotIdx);
      return;
    }
    if (state.selectedModalStoneIdx !== null) {
      const st = STONES[state.selectedModalStoneIdx];
      let closestGez = 0;
      let minDiff = Infinity;
      state.shots.forEach(s => {
        const d = Math.abs(s.gez - st.gez);
        if (d < minDiff) {
          minDiff = d;
          closestGez = s.gez;
        }
      });
      const closestInfo = state.shots.length > 0 ? translate(" — En yakın okun: {0} gez (±{1}g)", [closestGez, minDiff]) : '';
      endReflectionEl.textContent = translate("“{0} ({1} gez): {2}{3}.”", [st.name, st.gez, st.lore, closestInfo]);
      return;
    }
    endReflectionEl.textContent = state.defaultModalReflection;
  }

  function clearModalSelection() {
    state.selectedModalShotIdx = null;
    state.hoveredModalShotIdx = null;
    state.selectedModalStoneIdx = null;
    const allChips = stoneSealsRowEl.querySelectorAll('.stone-seal-chip');
    allChips.forEach(c => {
      c.classList.remove('selected');
      c.setAttribute('aria-pressed', 'false');
    });
    updateModalReflectionText();
    drawValleySummaryMap();
  }

  function selectModalShot(idx, toggleIfSame = true) {
    if (idx < 0 || idx >= state.shots.length) return;
    if (toggleIfSame && state.selectedModalShotIdx === idx) {
      state.selectedModalShotIdx = null;
    } else {
      state.selectedModalShotIdx = idx;
      state.selectedModalStoneIdx = null;
      const allChips = stoneSealsRowEl.querySelectorAll('.stone-seal-chip');
      allChips.forEach(c => {
        c.classList.remove('selected');
        c.setAttribute('aria-pressed', 'false');
      });
    }
    state.hoveredModalShotIdx = null;
    updateModalReflectionText();
    drawValleySummaryMap();
  }

  function selectModalStone(idx, toggleIfSame = true) {
    state.selectedModalShotIdx = null;
    state.hoveredModalShotIdx = null;
    const allChips = stoneSealsRowEl.querySelectorAll('.stone-seal-chip');
    if (toggleIfSame && state.selectedModalStoneIdx === idx) {
      state.selectedModalStoneIdx = null;
      allChips.forEach(c => {
        c.classList.remove('selected');
        c.setAttribute('aria-pressed', 'false');
      });
    } else {
      state.selectedModalStoneIdx = idx;
      allChips.forEach((c, cIdx) => {
        const sel = cIdx === idx;
        c.classList.toggle('selected', sel);
        c.setAttribute('aria-pressed', sel ? 'true' : 'false');
      });
    }
    updateModalReflectionText();
    drawValleySummaryMap();
  }

  function showEndOfDayModal(renderOnly = false) {
    endModalTimer = null;
    if (state.phase !== 'DONE' || (!renderOnly && endModalEl.classList.contains('visible'))) return;
    const maxGez = state.shots.reduce((m, s) => Math.max(m, s.gez), 0);
    const avgHarmony = Math.round(
      (state.shots.reduce((acc, s) => acc + s.harmony, 0) / Math.max(1, state.shots.length)) * 100
    );
    const avgPull = (
      state.shots.reduce((acc, s) => acc + s.pullSec, 0) / Math.max(1, state.shots.length)
    ).toFixed(1);

    // Okçu Defterine Kaydet
    if (!renderOnly) defter.recordSession(maxGez, state.conqueredCount, state.bullCount);

    let rank = translate("Talip");
    if (state.conqueredCount >= 5 && state.bullCount >= 1) rank = translate("Zirve Okçusu");
    else if (state.conqueredCount >= 5) rank = translate("Usta Okçu");
    else if (state.conqueredCount >= 4 || (state.conqueredCount >= 3 && avgHarmony >= 78)) rank = translate("Keskin Okçu");
    else if (state.conqueredCount >= 2 || avgHarmony >= 68) rank = translate("Okçu");
    else if (state.conqueredCount >= 1) rank = translate("Yolun Başında");

    endRankBadgeEl.textContent = rank;
    const bullStr = state.bullCount > 0 ? translate(" • ★{0} tam isabet", [state.bullCount]) : '';
    statStonesEl.textContent = translate("{0} / {1} taş{2}", [state.conqueredCount, STONES.length, bullStr]);
    statMaxDistEl.textContent = translate("{0} gez", [maxGez]);
    statBreathSyncEl.textContent = translate("%{0}", [avgHarmony]);
    statCalmRhythmEl.textContent = translate("{0} sn • Ahenk x{1}", [avgPull, state.maxStreak]);

    const balancedCount = state.shots.filter(s => s.harmony >= 0.72).length;
    defterLeftEl.textContent = translate("{0} • {1}. Gün • {2}/{3} Dengeli Nefes", [getActiveMorning().fullName, defter.data.sessions, balancedCount, TOTAL_ARROWS]);
    defterRightEl.textContent = translate("En İyi Atış: {0} gez • Toplam {1} Taş", [defter.data.bestGez, defter.data.totalStones]);
    valleyMapCanvas.setAttribute(
      'aria-label',
      translate("10 okun dağılımı: en uzak {0} gez, {1} taş vuruldu", [maxGez, state.conqueredCount])
    );

    if (state.conqueredCount >= 4) {
      state.defaultModalReflection = translate("“Nefesin yayla bir oldu; Uludağ vadisinde gün aydınlandı.”");
    } else if (avgHarmony >= 70) {
      state.defaultModalReflection = translate("“Her ok bir nefes; her nefes Bursa sabahında zihni berraklaştırır.”");
    } else {
      state.defaultModalReflection = REFLECTIONS()[defter.data.sessions % REFLECTIONS().length];
    }
    state.selectedModalStoneIdx = null;
    state.selectedModalShotIdx = null;
    state.hoveredModalShotIdx = null;
    endReflectionEl.textContent = state.defaultModalReflection;

    // Etkileşimli 5 Nişan Taşı İsabet Şeridi (Tıklanınca taşın okçu hikâyesini ve en yakın atışı gösterir)
    stoneSealsRowEl.innerHTML = '';
    STONES.forEach((st, idx) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      const k = String(st.gez);
      const pastBull = !st.bull && defter.data.bullStones && defter.data.bullStones[k];
      const pastConq = !st.conquered && defter.data.conqueredStones && defter.data.conqueredStones[k];
      let cls = 'stone-seal-chip';
      if (st.bull) cls += ' bull';
      else if (st.conquered) cls += ' conquered';
      else if (pastBull) cls += ' past-bull';
      else if (pastConq) cls += ' past-conquered';

      chip.className = cls;
      const shortName = st.name.replace(translate(" Taşı"), '');
      const icon = st.bull ? '★ ' : (st.conquered ? '✓ ' : ((pastBull || pastConq) ? '· ' : ''));
      chip.textContent = `${icon}${shortName}`;
      chip.setAttribute('aria-label', translate("{0} ({1} gez)", [st.name, st.gez]));
      chip.setAttribute('aria-pressed', 'false');
      if (pastBull || pastConq) {
        chip.title = translate("Önceki günlerde vuruldu");
      }

      chip.addEventListener('click', () => {
        selectModalStone(idx, true);
      });

      stoneSealsRowEl.appendChild(chip);
    });

    endModalEl.classList.add('visible');
    requestAnimationFrame(() => {
      drawValleySummaryMap();
    });
    // visibility geçişinin ilk karesinde düğme henüz odaklanamaz; bir an sonra odakla
    setTimeout(() => {
      if (endModalEl.classList.contains('visible') && !endModalEl.contains(document.activeElement)) {
        restartBtn.classList.toggle('quiet-focus', !lastInputWasKeyboard);
        restartBtn.focus({ preventScroll: true });
      }
    }, 80);
  }

  function resetSession() {
    if (endModalTimer !== null) {
      // Özet açılmadan yeni güne geçildi: biten gün yine de deftere işlenir
      clearTimeout(endModalTimer);
      endModalTimer = null;
      if (state.phase === 'DONE' && state.shots.length >= TOTAL_ARROWS) {
        defter.recordSession(state.shots.reduce((m, sh) => Math.max(m, sh.gez), 0), state.conqueredCount, state.bullCount);
      }
    }
    sound.stopBowDraw();
    sound.stopExhale();
    endModalEl.classList.remove('visible');
    STONES.forEach(s => {
      s.conquered = false;
      s.bull = false;
    });
    // Yeni günde bir sonraki Uludağ sabah atmosferine geç
    state.morningIdx = (state.morningIdx + 1) % MORNING_MODES.length;
    state.sessionStartBestGez = defter.data.bestGez;
    state.arrowIndex = 0;
    state.phase = 'IDLE';
    state.dawnProgress = 0;
    state.targetDawn = 0;
    state.cameraZoom = 1;
    state.cameraZoomVel = 0;
    state.cameraX = 0;
    state.cameraVel = 0;
    state.targetCameraX = 0;
    state.activeTargetIdx = 0;
    state.conqueredCount = 0;
    state.bullCount = 0;
    state.harmonyStreak = 0;
    state.maxStreak = 1;
    state.targetAimDeg = STONES[0].hintDeg;
    state.tremorDeg = 0;
    state.strainAmount = 0;
    state.recoilOffset = 0;
    state.shots = [];
    state.lastShot = null;
    state.landedArrows = [];
    state.landingEffects = [];
    state.floatingBanners = [];
    state.startledBirds = [];
    state.activeArrow = null;
    pickNextWind();
    renderQuiverUI();
    const mName = getActiveMorning().fullName;
    setGuideMain(translate("{0} • Siftah Taşı'na nişan al", [mName]));
    setGuideSub(translate("Basılı tut: 4 sn nefes al • Açı: sürükle ya da ↑/↓"));
  }

  restartBtn.addEventListener('click', resetSession);

  // Vadi Özet Haritası Üzerinde Doğrudan Taş veya 10 Ok Telemetrisi Seçimi (Adım 19 & 25)
  valleyMapCanvas.addEventListener('pointerdown', (e) => {
    const rect = valleyMapCanvas.getBoundingClientRect();
    if (!rect.width) return;
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    const w = rect.width;
    const h = rect.height || 92;

    // Sağ üstteki "Seçili: ... · Temizle ×" alanına dokunulduğunda seçimi sıfırla (Adım 34)
    if ((state.selectedModalStoneIdx !== null || state.selectedModalShotIdx !== null) && clickY <= 20 && clickX >= w - 165) {
      clearModalSelection();
      return;
    }

    const padL = 22;
    const padR = 20;
    const minG = 160;
    const maxG = 920;
    const gToX = (g) => padL + ((g - minG) / (maxG - minG)) * (w - padL - padR);
    const groundY = (g) => {
      const t = (g - minG) / (maxG - minG);
      return h * 0.73 - Math.max(0, 1 - t * 3.2) * 15 + Math.sin(t * Math.PI * 2.5) * 3;
    };

    // Önce tıklanan noktaya <= 11px yakınlıkta bir ok noktası var mı ve en yakın taştan daha mı yakın kontrol et
    const clickedGez = minG + ((clickX - padL) / Math.max(1, w - padL - padR)) * (maxG - minG);
    let nearestStoneIdx = 0;
    let minStonePx = Infinity;
    STONES.forEach((st, idx) => {
      const sx = gToX(st.gez);
      const dPx = Math.abs(sx - clickX);
      if (dPx < minStonePx) {
        minStonePx = dPx;
        nearestStoneIdx = idx;
      }
    });

    let nearestShotIdx = -1;
    let minShotDist = Infinity;
    state.shots.forEach((s, idx) => {
      const tx = gToX(s.gez);
      const ty = groundY(s.gez);
      const dist = Math.hypot(tx - clickX, ty - clickY);
      if (dist < minShotDist) {
        minShotDist = dist;
        nearestShotIdx = idx;
      }
    });

    // Eğer ok noktasına doğrudan (<11px) tıklandıysa ve bir nişan taşı sütununun tam üstü değilse (>14px) ok telemetrisini sabitle/kaldır
    if (nearestShotIdx !== -1 && minShotDist <= 11 && minStonePx > 14) {
      selectModalShot(nearestShotIdx, true);
      return;
    }

    selectModalStone(nearestStoneIdx, true);
    const chips = stoneSealsRowEl.querySelectorAll('.stone-seal-chip');
    if (chips[nearestStoneIdx] && state.selectedModalStoneIdx === nearestStoneIdx) {
      chips[nearestStoneIdx].focus({ preventScroll: true });
    }
  });

  valleyMapCanvas.addEventListener('pointermove', (e) => {
    const rect = valleyMapCanvas.getBoundingClientRect();
    if (!rect.width || state.shots.length === 0) return;
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const padL = 22;
    const padR = 20;
    const minG = 160;
    const maxG = 920;
    const w = rect.width;
    const h = rect.height || 92;
    const gToX = (g) => padL + ((g - minG) / (maxG - minG)) * (w - padL - padR);
    const groundY = (g) => {
      const t = (g - minG) / (maxG - minG);
      return h * 0.73 - Math.max(0, 1 - t * 3.2) * 15 + Math.sin(t * Math.PI * 2.5) * 3;
    };

    let hoverShotIdx = null;
    let minD = 12;
    state.shots.forEach((s, idx) => {
      const tx = gToX(s.gez);
      const ty = groundY(s.gez);
      const d = Math.hypot(tx - mx, ty - my);
      if (d < minD) {
        minD = d;
        hoverShotIdx = idx;
      }
    });

    if (hoverShotIdx !== state.hoveredModalShotIdx) {
      state.hoveredModalShotIdx = hoverShotIdx;
      updateModalReflectionText();
      drawValleySummaryMap();
    }
  });

  valleyMapCanvas.addEventListener('pointerleave', () => {
    if (state.hoveredModalShotIdx !== null) {
      state.hoveredModalShotIdx = null;
      updateModalReflectionText();
      drawValleySummaryMap();
    }
  });

  // --- GİRİŞ KONTROLLERİ VE SAĞLAMLIK (break-ui & visibilitychange) ---
  function onPointerDown(e) {
    lastInputWasKeyboard = false;
    if (e.target.closest('button, details') || e.target.closest('.modal-card')) return;
    if (e.button !== undefined && e.button !== 0) return; // Yalnızca sol tık veya dokunma
    if (state.phase === 'DONE' || state.phase === 'FLIGHT') return;
    // Nefes sürerken (ikinci parmak ya da klavyeyle başlamış çekiş) yeni basış çekişi baştan başlatmaz
    if (state.phase === 'INHALE') return;

    state.activePointerId = e.pointerId;
    state.activePointerType = e.pointerType || 'mouse';
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch (err) {}
    startInhale(e.clientY);
  }

  function onPointerMove(e) {
    if (state.phase !== 'INHALE' || state.grabStartY === null) return;
    if (state.activePointerId !== null && e.pointerId !== state.activePointerId) return;
    const deltaY = state.grabStartY - e.clientY;
    const rawAim = state.grabStartAim + deltaY * 0.095;
    state.targetAimDeg = rubberband(rawAim, 22, 48);
  }

  function onPointerUp(e) {
    // Yalnız çekişi başlatan parmak/fare bırakınca ok çıkar; klavyeyle başlayan çekişi tıklama bırakmaz
    if (state.activePointerId === null || e.pointerId !== state.activePointerId) return;
    state.activePointerId = null;
    state.grabStartY = null;
    if (state.phase === 'INHALE' && !state.inhaleFromKeyboard) {
      releaseArrow();
    }
  }

  window.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', (e) => {
    if (e.pointerId === state.activePointerId) cancelInhale();
  });
  window.addEventListener('contextmenu', (e) => {
    if (state.phase === 'INHALE') {
      e.preventDefault();
      // Dokunmatikte uzun basış da contextmenu üretebilir (Android, Windows); o bir sağ tık değildir, çekiş sürer
      if (state.activePointerType !== 'touch' && state.activePointerType !== 'pen') {
        cancelInhale();
      }
    }
  });

  // Sekme değiştiğinde veya pencere odağı kaybolduğunda duraklat (ok harcama, sesi askıya al)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (state.phase === 'INHALE') {
        cancelInhale(translate("Oturum duraklatıldı • Yay sakinlikle indirildi"));
      }
      sound.suspend();
    } else {
      lastFrameTime = performance.now();
      if (sound.enabled && sound.initialized) {
        sound.resume();
      }
    }
  });

  window.addEventListener('blur', () => {
    if (state.phase === 'INHALE') {
      cancelInhale(translate("Yay sakinlikle indirildi • Devam etmek için basılı tut"));
    }
  });

  window.addEventListener('keydown', (e) => {
    // Tarayıcı kısayolları (Ctrl/Cmd+R yenile vb.) oyuna takılmaz
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    lastInputWasKeyboard = true;
    restartBtn.classList.remove('quiet-focus');
    if (state.phase === 'DONE' && endModalEl.classList.contains('visible')) {
      if (e.code === 'Tab') {
        const focusables = Array.from(endModalEl.querySelectorAll('button:not([disabled])'));
        if (focusables.length > 0) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && (document.activeElement === first || !endModalEl.contains(document.activeElement))) {
            e.preventDefault();
            last.focus({ preventScroll: true });
            return;
          } else if (!e.shiftKey && (document.activeElement === last || !endModalEl.contains(document.activeElement))) {
            e.preventDefault();
            first.focus({ preventScroll: true });
            return;
          }
        }
      }
      if ((e.code === 'Enter' || e.code === 'Space') && !e.repeat) {
        const activeEl = document.activeElement;
        if (!(activeEl instanceof HTMLButtonElement)) {
          e.preventDefault();
          resetSession();
          return;
        }
      }
      if (e.code === 'ArrowRight' || e.code === 'ArrowLeft') {
        e.preventDefault();
        const dir = e.code === 'ArrowRight' ? 1 : -1;
        const nextIdx = state.selectedModalStoneIdx === null
          ? (dir === 1 ? 0 : STONES.length - 1)
          : (state.selectedModalStoneIdx + dir + STONES.length) % STONES.length;
        selectModalStone(nextIdx, false);
        const chips = stoneSealsRowEl.querySelectorAll('.stone-seal-chip');
        if (chips[nextIdx]) chips[nextIdx].focus({ preventScroll: true });
        return;
      }
      if ((e.code === 'ArrowUp' || e.code === 'ArrowDown') && state.shots.length > 0) {
        e.preventDefault();
        const dir = e.code === 'ArrowUp' ? 1 : -1;
        const nextShot = state.selectedModalShotIdx === null
          ? (dir === 1 ? 0 : state.shots.length - 1)
          : (state.selectedModalShotIdx + dir + state.shots.length) % state.shots.length;
        selectModalShot(nextShot, false);
        return;
      }
      if (/^Digit[0-9]$/.test(e.code) && state.shots.length > 0) {
        e.preventDefault();
        const digit = parseInt(e.code.replace('Digit', ''), 10);
        const shotIdx = digit === 0 ? 9 : digit - 1;
        if (shotIdx < state.shots.length) {
          selectModalShot(shotIdx, true);
        }
        return;
      }
      if (e.code === 'Escape' && (state.selectedModalStoneIdx !== null || state.selectedModalShotIdx !== null)) {
        e.preventDefault();
        clearModalSelection();
        restartBtn.focus({ preventScroll: true });
        return;
      }
    }
    if (e.code === 'Escape') {
      if (state.phase === 'INHALE') {
        e.preventDefault();
        cancelInhale();
      }
      return;
    }
    if (e.code === 'KeyM') {
      e.preventDefault();
      sesiDegistir();
      return;
    }
    if (e.code === 'KeyV') {
      e.preventDefault();
      cycleMorningMode();
      return;
    }
    if (e.code === 'KeyR' && state.phase === 'DONE') {
      e.preventDefault();
      resetSession();
      return;
    }
    if (e.code === 'Space' && !e.repeat) {
      if (state.phase === 'DONE') return;
      // Klavyeyle odaklanmış düğmede Boşluk düğmenin kendisini çalıştırır
      if (e.target instanceof Element && e.target.closest('button, details')) return;
      e.preventDefault();
      if (state.phase === 'IDLE' || state.phase === 'SETTLE') {
        startInhale(null);
      }
    } else if (e.code === 'ArrowUp' && (state.phase === 'INHALE' || state.phase === 'IDLE' || state.phase === 'SETTLE')) {
      e.preventDefault();
      state.targetAimDeg = clamp(state.targetAimDeg + 1.2, 22, 48);
      state.preAimFlashTime = 1.1;
      sound.playAimTick(state.targetAimDeg);
      if (state.phase !== 'INHALE') {
        const tStone = getActiveTargetStone();
        setGuideMain(translate("Açı: {0}° • Hedef: {1} ({2} gez)", [Math.round(state.targetAimDeg), tStone.name, tStone.gez]));
      }
    } else if (e.code === 'ArrowDown' && (state.phase === 'INHALE' || state.phase === 'IDLE' || state.phase === 'SETTLE')) {
      e.preventDefault();
      state.targetAimDeg = clamp(state.targetAimDeg - 1.2, 22, 48);
      state.preAimFlashTime = 1.1;
      sound.playAimTick(state.targetAimDeg);
      if (state.phase !== 'INHALE') {
        const tStone = getActiveTargetStone();
        setGuideMain(translate("Açı: {0}° • Hedef: {1} ({2} gez)", [Math.round(state.targetAimDeg), tStone.name, tStone.gez]));
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    if (e.code === 'Space') {
      if (state.phase === 'INHALE' && state.inhaleFromKeyboard) {
        e.preventDefault();
        releaseArrow();
      }
    }
  });

  // Masaüstünde fare tekerleği (wheel) ile zahmetsiz kepaze açısı ayarı (Adım 27 & 30)
  window.addEventListener('wheel', (e) => {
    if (e.ctrlKey || e.metaKey) return; // tarayıcı yakınlaştırması serbest
    if (state.phase === 'DONE' || endModalEl.classList.contains('visible')) return;
    if (state.phase === 'IDLE' || state.phase === 'SETTLE' || state.phase === 'INHALE') {
      e.preventDefault();
      const step = e.deltaY < 0 ? 1.0 : -1.0;
      state.targetAimDeg = clamp(state.targetAimDeg + step, 22, 48);
      state.preAimFlashTime = 1.1;
      sound.playAimTick(state.targetAimDeg);
      if (state.phase !== 'INHALE') {
        const tStone = getActiveTargetStone();
        setGuideMain(translate("Açı: {0}° • Hedef: {1} ({2} gez)", [Math.round(state.targetAimDeg), tStone.name, tStone.gez]));
      }
    }
  }, { passive: false });

  // --- DRAMATİK ULUDAĞ VE BURSA SAHNE ÇİZİMİ ---

  function drawSky(w, h, dawn) {
    const mode = getActiveMorning();
    const c0 = lerpColor(mode.sky0[0], mode.sky0[1], dawn);
    const c1 = lerpColor(mode.sky1[0], mode.sky1[1], dawn);
    const c2 = lerpColor(mode.sky2[0], mode.sky2[1], dawn);
    const c3 = lerpColor(mode.sky3[0], mode.sky3[1], dawn);
    const c4 = lerpColor(mode.sky4[0], mode.sky4[1], dawn);

    const grad = ctx.createLinearGradient(0, 0, 0, h * 0.78);
    grad.addColorStop(0.0, c0);
    grad.addColorStop(0.30, c1);
    grad.addColorStop(0.55, c2);
    grad.addColorStop(0.80, c3);
    grad.addColorStop(1.0, c4);

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const starAlpha = Math.max(0, 1 - dawn * 1.25);
    if (starAlpha > 0.015) {
      ctx.fillStyle = '#ffffff';
      for (const st of state.stars) {
        const horizonFade = clamp(1 - st.y / 0.50, 0.15, 1);
        const tw = prefersReducedMotion ? 0.75 : (0.45 + 0.55 * Math.sin(state.time * 1.7 + st.twinkle));
        ctx.globalAlpha = starAlpha * horizonFade * tw;
        ctx.beginPath();
        ctx.arc(st.x * w, st.y * h, st.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const venusAlpha = Math.max(0, 1 - dawn * 1.4);
    if (venusAlpha > 0.02) {
      const vx = w * 0.76 - state.cameraX * 0.02;
      const vy = h * 0.21;
      ctx.globalAlpha = venusAlpha;
      const vGlow = ctx.createRadialGradient(vx, vy, 0.5, vx, vy, 13);
      vGlow.addColorStop(0, 'rgba(255, 248, 228, 0.98)');
      vGlow.addColorStop(0.4, 'rgba(160, 205, 255, 0.38)');
      vGlow.addColorStop(1, 'rgba(160, 205, 255, 0)');
      ctx.fillStyle = vGlow;
      ctx.beginPath();
      ctx.arc(vx, vy, 13, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(vx, vy, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    const sunX = w * 0.75 - state.cameraX * 0.035;
    const sunY = lerp(h * 0.56, h * 0.255, dawn);
    const sunRadius = Math.min(w, h) * (0.12 + dawn * 0.06);

    const sunGlow = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, sunRadius * 3.1);
    sunGlow.addColorStop(0, 'rgba(255, 232, 185, 0.94)');
    sunGlow.addColorStop(0.28, 'rgba(244, 123, 62, 0.50)');
    sunGlow.addColorStop(0.62, 'rgba(232, 93, 42, 0.16)');
    sunGlow.addColorStop(1, 'rgba(232, 93, 42, 0)');

    ctx.fillStyle = sunGlow;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunRadius * 3.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = `rgba(255, 240, 205, ${0.38 + dawn * 0.54})`;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunRadius * 0.36, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawGodRays(w, h, dawn) {
    const sunX = w * 0.75 - state.cameraX * 0.035;
    const sunY = lerp(h * 0.56, h * 0.255, dawn);
    const rayAlpha = 0.025 + dawn * 0.045;

    ctx.save();
    for (let i = 0; i < 6; i++) {
      const sway = prefersReducedMotion ? 0 : Math.sin(state.time * 0.18 + i * 1.05) * 0.025;
      const angle = -2.55 + dawn * 0.22 + i * 0.31 + sway;
      const spread = 0.085 + (i % 2) * 0.03;
      const length = Math.max(w, h) * 1.05;

      const grad = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, length * 0.78);
      grad.addColorStop(0, `rgba(255, 206, 138, ${rayAlpha})`);
      grad.addColorStop(0.55, `rgba(244, 123, 62, ${rayAlpha * 0.38})`);
      grad.addColorStop(1, 'rgba(244, 123, 62, 0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(sunX, sunY);
      ctx.lineTo(sunX + Math.cos(angle - spread) * length, sunY + Math.sin(angle - spread) * length);
      ctx.lineTo(sunX + Math.cos(angle + spread) * length, sunY + Math.sin(angle + spread) * length);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawMistLayer(w, baseY, height, alpha, speedFactor, dawn) {
    const mode = getActiveMorning();
    const effectiveAlpha = clamp(alpha * mode.mistBoost, 0, 0.42);
    const mistGrad = ctx.createLinearGradient(0, baseY - height * 0.45, 0, baseY + height * 0.65);
    const r = Math.round(lerp(140, 255, dawn));
    const g = Math.round(lerp(182, 208, dawn));
    const b = Math.round(lerp(235, 168, dawn));

    mistGrad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`);
    mistGrad.addColorStop(0.48, `rgba(${r}, ${g}, ${b}, ${effectiveAlpha})`);
    mistGrad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

    const drift = prefersReducedMotion ? 0 : state.time * 13 * speedFactor;
    ctx.fillStyle = mistGrad;
    ctx.beginPath();
    ctx.moveTo(0, baseY + height);
    for (let x = 0; x <= w + 40; x += 36) {
      const wave = Math.sin((x + drift - state.cameraX * speedFactor) * 0.007) * 9;
      ctx.lineTo(x, baseY - height * 0.35 + wave);
    }
    ctx.lineTo(w, baseY + height);
    ctx.closePath();
    ctx.fill();
  }

  function drawBirdFlocks(w, h, dawn) {
    ctx.strokeStyle = lerpColor('#1d3058', '#3c2938', dawn);
    ctx.lineWidth = 1.45;
    ctx.lineCap = 'round';

    for (const flock of state.birdFlocks) {
      const travel = prefersReducedMotion ? 0 : (state.time * flock.speed) % 1.25;
      const fx = ((flock.baseX + travel) % 1.25 - 0.1) * w - state.cameraX * 0.07;
      const fy = flock.baseY * h - dawn * 18;

      for (const b of flock.birds) {
        const bx = fx + b.dx;
        const by = fy + b.dy;
        const flap = prefersReducedMotion ? 2.0 : Math.sin(state.time * 5.4 + b.phase) * 3.8;

        ctx.beginPath();
        ctx.moveTo(bx - b.span, by - flap);
        ctx.quadraticCurveTo(bx - b.span * 0.45, by - flap * 0.3 - 2, bx, by);
        ctx.quadraticCurveTo(bx + b.span * 0.45, by - flap * 0.3 - 2, bx + b.span, by - flap);
        ctx.stroke();
      }
    }
  }

  function drawCypress(tx, ty, scale, sway, fillColor, rimAlpha) {
    const th = 56 * scale;
    const tw = 9.5 * scale;
    // Ahşap servi gövdesi (Adım 35)
    ctx.fillStyle = '#070d1c';
    ctx.fillRect(tx - 1.4 * scale, ty - 7.5 * scale, 2.8 * scale, 7.5 * scale);

    ctx.fillStyle = fillColor;
    ctx.beginPath();
    ctx.moveTo(tx - 1.4 * scale, ty - 5.5 * scale);
    ctx.bezierCurveTo(
      tx - tw * 1.15, ty - th * 0.25,
      tx - tw * 0.75, ty - th * 0.68,
      tx + sway * scale, ty - th
    );
    ctx.bezierCurveTo(
      tx + tw * 0.75, ty - th * 0.68,
      tx + tw * 1.15, ty - th * 0.25,
      tx + 1.4 * scale, ty - 5.5 * scale
    );
    ctx.closePath();
    ctx.fill();

    // Servi içi katman boğumu ve doğu yüzü sabah kenar ışığı
    if (rimAlpha > 0.02) {
      ctx.strokeStyle = `rgba(255, 194, 122, ${rimAlpha * 0.45})`;
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(tx - tw * 0.48, ty - th * 0.36);
      ctx.quadraticCurveTo(tx + sway * 0.3 * scale, ty - th * 0.42, tx + tw * 0.55, ty - th * 0.34);
      ctx.moveTo(tx - tw * 0.32, ty - th * 0.62);
      ctx.quadraticCurveTo(tx + sway * 0.6 * scale, ty - th * 0.68, tx + tw * 0.38, ty - th * 0.60);
      ctx.stroke();

      ctx.strokeStyle = `rgba(255, 190, 118, ${rimAlpha})`;
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(tx + sway * scale, ty - th);
      ctx.bezierCurveTo(
        tx + tw * 0.75, ty - th * 0.68,
        tx + tw * 1.15, ty - th * 0.25,
        tx + 1.4 * scale, ty - 5.5 * scale
      );
      ctx.stroke();
    }

    // Uludağ Karı sabahında servi sırtında ince kar örtüsü (Adım 38)
    if (getActiveMorning().id === 'kar') {
      ctx.strokeStyle = 'rgba(238, 247, 255, 0.52)';
      ctx.lineWidth = 1.3 * scale;
      ctx.beginPath();
      ctx.moveTo(tx + sway * scale, ty - th);
      ctx.bezierCurveTo(
        tx + tw * 0.65, ty - th * 0.72,
        tx + tw * 0.92, ty - th * 0.42,
        tx + tw * 0.75, ty - th * 0.30
      );
      ctx.stroke();
    }
  }

  function drawUludagAndBursa(w, h, dawn) {
    const mode = getActiveMorning();
    drawGodRays(w, h, dawn);

    // 1. Katman: Uludağ Büyük Zirve, Kuşaklıkaya ve Bakacak Sırtları
    const p1 = -state.cameraX * 0.045;
    const mtn1Grad = ctx.createLinearGradient(0, h * 0.26, 0, h * 0.60);
    mtn1Grad.addColorStop(0, lerpColor(mode.mtn1Top[0], mode.mtn1Top[1], dawn));
    mtn1Grad.addColorStop(1, lerpColor(mode.mtn1Bot[0], mode.mtn1Bot[1], dawn));
    ctx.fillStyle = mtn1Grad;

    const ridgePts = [
      [0.00, 0.52],
      [0.11, 0.45],
      [0.21, 0.39],
      [0.29, 0.41],
      [0.42, 0.33],
      [0.54, 0.29],
      [0.64, 0.255],
      [0.72, 0.28],
      [0.83, 0.36],
      [0.93, 0.43],
      [1.05, 0.48]
    ];

    ctx.beginPath();
    ctx.moveTo(0, h);
    ridgePts.forEach((pt, idx) => {
      const rx = pt[0] * w + (idx === 0 || idx === ridgePts.length - 1 ? 0 : p1);
      const ry = pt[1] * h;
      ctx.lineTo(rx, ry);
    });
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // Doğal Sırt Karı (Uludağ Karı sabahında daha yoğun)
    const snowAlpha = clamp((0.22 + dawn * 0.26) * mode.snowBoost, 0.1, 0.65);
    const snowGrad = ctx.createLinearGradient(0, h * 0.25, 0, h * 0.44);
    snowGrad.addColorStop(0, `rgba(255, 240, 222, ${snowAlpha})`);
    snowGrad.addColorStop(0.55, `rgba(210, 225, 250, ${snowAlpha * 0.48})`);
    snowGrad.addColorStop(1, 'rgba(180, 205, 245, 0)');
    ctx.fillStyle = snowGrad;

    ctx.beginPath();
    ctx.moveTo(0.36 * w + p1, 0.365 * h);
    ctx.lineTo(0.42 * w + p1, 0.33 * h);
    ctx.lineTo(0.54 * w + p1, 0.29 * h);
    ctx.lineTo(0.64 * w + p1, 0.255 * h);
    ctx.lineTo(0.72 * w + p1, 0.28 * h);
    ctx.lineTo(0.81 * w + p1, 0.345 * h);
    ctx.bezierCurveTo(
      0.76 * w + p1, 0.365 * h,
      0.73 * w + p1, 0.315 * h,
      0.68 * w + p1, 0.345 * h
    );
    ctx.bezierCurveTo(
      0.64 * w + p1, 0.385 * h,
      0.61 * w + p1, 0.305 * h,
      0.56 * w + p1, 0.345 * h
    );
    ctx.bezierCurveTo(
      0.51 * w + p1, 0.375 * h,
      0.46 * w + p1, 0.34 * h,
      0.41 * w + p1, 0.375 * h
    );
    ctx.closePath();
    ctx.fill();

    // Uludağ Doğu Sırtı Alpenglow (Sabah ilerledikçe karlara vuran pembe-altın güneş kızıllığı)
    const alpenAlpha = clamp((dawn - 0.18) * 0.42, 0, 0.34);
    if (alpenAlpha > 0.01) {
      const alpenGrad = ctx.createLinearGradient(0.45 * w + p1, h * 0.25, 0.82 * w + p1, h * 0.39);
      alpenGrad.addColorStop(0, `rgba(255, 196, 136, ${alpenAlpha * 0.55})`);
      alpenGrad.addColorStop(0.55, `rgba(255, 152, 112, ${alpenAlpha})`);
      alpenGrad.addColorStop(1, 'rgba(255, 130, 95, 0)');
      ctx.fillStyle = alpenGrad;
      ctx.fill();
    }

    // Uludağ Sırtı Rim-Light
    ctx.strokeStyle = `rgba(255, 192, 118, ${0.22 + dawn * 0.36})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ridgePts.forEach((pt, idx) => {
      const rx = pt[0] * w + (idx === 0 || idx === ridgePts.length - 1 ? 0 : p1);
      const ry = pt[1] * h;
      if (idx === 0) ctx.moveTo(rx, ry);
      else ctx.lineTo(rx, ry);
    });
    ctx.stroke();

    drawBirdFlocks(w, h, dawn);
    drawMistLayer(w, h * 0.53, 44, 0.14 + dawn * 0.07, 0.08, dawn);

    // 2. Katman: Bursa Tarihi Şehir Sırtı
    const p2 = -state.cameraX * 0.11;
    const mtn2 = lerpColor(mode.mtn2[0], mode.mtn2[1], dawn);
    const getBursaRidgeY = (screenX) => {
      const nx = (screenX - p2) / Math.max(1, w);
      return h * (0.558 - Math.sin(nx * Math.PI * 1.15) * 0.018 + Math.cos(nx * Math.PI * 3.2) * 0.008);
    };

    ctx.fillStyle = mtn2;
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let sx = 0; sx <= w + 24; sx += 24) {
      ctx.lineTo(sx, getBursaRidgeY(sx));
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // A) Kule
    const kuleX = w * 0.25 + p2;
    const kuleY = getBursaRidgeY(kuleX) + 3;
    ctx.fillStyle = mtn2;
    ctx.fillRect(kuleX - 24, kuleY - 7, 44, 12);
    ctx.fillRect(kuleX - 3.2, kuleY - 34, 6.4, 34);
    ctx.fillRect(kuleX - 4.0, kuleY - 26, 8.0, 2);
    ctx.fillRect(kuleX - 3.8, kuleY - 35, 7.6, 2);
    ctx.fillStyle = `rgba(255, 200, 120, ${0.75 - dawn * 0.45})`;
    ctx.beginPath();
    ctx.arc(kuleX, kuleY - 30, 1.4, 0, Math.PI * 2);
    ctx.fill();

    // B) Kubbeli yapı
    const yapiX = w * 0.52 + p2;
    const yapiY = getBursaRidgeY(yapiX) + 4;
    ctx.fillStyle = mtn2;
    ctx.fillRect(yapiX - 42, yapiY - 11, 84, 16);
    [-30, -15, 0, 15, 30].forEach((dx, idx) => {
      const r = idx === 2 ? 9.5 : 8.0;
      ctx.beginPath();
      ctx.arc(yapiX + dx, yapiY - 11, r, Math.PI, 0);
      ctx.fill();
      ctx.fillRect(yapiX + dx - 0.4, yapiY - 11 - r - 3, 0.8, 3);
    });

    [-47, 45].forEach(mxOffset => {
      const mx = yapiX + mxOffset;
      const mh = 54;
      ctx.fillStyle = mtn2;
      ctx.fillRect(mx - 2.5, yapiY - 14, 5.0, 16);
      ctx.fillRect(mx - 1.7, yapiY - mh, 3.4, mh);
      ctx.fillRect(mx - 3.5, yapiY - mh + 13, 7.0, 2.3);
      ctx.fillRect(mx - 3.1, yapiY - mh + 26, 6.2, 2.1);
      ctx.beginPath();
      ctx.moveTo(mx - 1.8, yapiY - mh);
      ctx.lineTo(mx, yapiY - mh - 14);
      ctx.lineTo(mx + 1.8, yapiY - mh);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(mx - 0.4, yapiY - mh - 18, 0.8, 4);

      // Kule ışıkları (seher vakti parlar)
      const isikAlpha = Math.max(0, 0.75 - dawn * 0.85);
      if (isikAlpha > 0.05) {
        ctx.fillStyle = `rgba(255, 200, 118, ${isikAlpha})`;
        ctx.beginPath();
        ctx.arc(mx, yapiY - mh + 13, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // C) Gökdere Kemerli Irgandı Köprüsü Silüeti (vadide)
    const irgandiX = w * 0.645 + p2;
    const irgandiY = getBursaRidgeY(irgandiX) + 7;
    ctx.fillStyle = mtn2;
    ctx.fillRect(irgandiX - 18, irgandiY - 5, 36, 5);
    // Köprü üstü geleneksel arasta çatısı
    ctx.beginPath();
    ctx.moveTo(irgandiX - 15, irgandiY - 5);
    ctx.lineTo(irgandiX - 11, irgandiY - 9);
    ctx.lineTo(irgandiX + 11, irgandiY - 9);
    ctx.lineTo(irgandiX + 15, irgandiY - 5);
    ctx.closePath();
    ctx.fill();

    // D) Turkuaz kubbe
    const kubbe2X = w * 0.75 + p2;
    const kubbe2Y = getBursaRidgeY(kubbe2X) + 3;
    ctx.fillStyle = mtn2;
    ctx.fillRect(kubbe2X - 18, kubbe2Y - 5, 36, 12);
    ctx.fillStyle = lerpColor('#0e2b36', '#1a5c5c', 0.35 + dawn * 0.5);
    ctx.fillRect(kubbe2X - 10, kubbe2Y - 17, 10, 13);
    ctx.fillStyle = lerpColor('#154550', '#278a84', 0.4 + dawn * 0.55);
    ctx.fillRect(kubbe2X, kubbe2Y - 17, 10, 13);
    ctx.beginPath();
    ctx.moveTo(kubbe2X - 10, kubbe2Y - 17);
    ctx.quadraticCurveTo(kubbe2X - 9, kubbe2Y - 30, kubbe2X, kubbe2Y - 35);
    ctx.quadraticCurveTo(kubbe2X + 9, kubbe2Y - 30, kubbe2X + 10, kubbe2Y - 17);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = `rgba(126, 240, 230, ${0.26 + dawn * 0.32})`;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(kubbe2X, kubbe2Y - 35);
    ctx.quadraticCurveTo(kubbe2X + 9, kubbe2Y - 30, kubbe2X + 10, kubbe2Y - 17);
    ctx.lineTo(kubbe2X + 10, kubbe2Y - 4);
    ctx.stroke();

    // Bursa etekleri seher ışıkları
    const cityLightAlpha = Math.max(0, 0.78 - dawn * 0.85);
    if (cityLightAlpha > 0.03) {
      for (const lt of state.bursaLights) {
        const lx = lt.x * w + p2;
        const ly = getBursaRidgeY(lx) + 14 + lt.yOffset;
        const flick = prefersReducedMotion ? 0.8 : (0.6 + 0.4 * Math.sin(state.time * 2.3 + lt.flicker));
        ctx.fillStyle = `rgba(255, 196, 112, ${cityLightAlpha * flick})`;
        ctx.beginPath();
        ctx.arc(lx, ly, lt.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const sway = prefersReducedMotion ? 0 : Math.sin(state.time * 1.45) * state.wind * 4.5;
    for (const tree of state.cypressTrees) {
      if (tree.layer === 2) {
        const tx = tree.x * w + p2;
        drawCypress(tx, getBursaRidgeY(tx) + 16, tree.scale * 0.86, sway, mtn2, 0.14 + dawn * 0.2);
      }
    }

    // Bursa çınarı: alçak, geniş taç; sessiz bir şehir ipucu.
    const planeX = w * 0.48 + p2;
    const planeY = getBursaRidgeY(planeX) + 10;
    ctx.save();
    ctx.translate(planeX, planeY);
    ctx.strokeStyle = mtn2;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(-1, -23);
    ctx.moveTo(-1, -14); ctx.lineTo(-16, -29);
    ctx.moveTo(-1, -17); ctx.lineTo(18, -31);
    ctx.stroke();
    ctx.fillStyle = lerpColor('#102a30', '#24544c', dawn);
    for (const [x, y, rx, ry] of PLANE_CROWN) {
      ctx.beginPath(); ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2); ctx.fill();
    }
    ctx.restore();

    drawMistLayer(w, h * 0.625, 48, 0.17 + dawn * 0.08, 0.15, dawn);

    // 3. Katman: Yakın Çam/Servi Sırtı
    const p3 = -state.cameraX * 0.19;
    const mtn3 = lerpColor(mode.mtn3[0], mode.mtn3[1], dawn);
    ctx.fillStyle = mtn3;
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, h * 0.655);
    ctx.bezierCurveTo(w * 0.28 + p3, h * 0.605, w * 0.55 + p3, h * 0.665, w * 0.84 + p3, h * 0.615);
    ctx.lineTo(w, h * 0.645);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    for (const tree of state.cypressTrees) {
      if (tree.layer === 3) {
        drawCypress(tree.x * w + p3, h * 0.65, tree.scale, sway * 1.15, mtn3, 0.18 + dawn * 0.24);
      }
    }
  }

  function drawWindCurrents(w, h) {
    const absW = Math.abs(state.wind);
    if (absW < 0.08 || prefersReducedMotion) return;

    const dir = state.wind >= 0 ? 1 : -1;
    const alphaBase = clamp(absW * 0.26, 0.04, 0.22);
    ctx.strokeStyle = `rgba(255, 212, 160, ${alphaBase})`;
    ctx.lineWidth = 1.15;
    ctx.lineCap = 'round';

    for (const ws of state.windStreaks) {
      const travel = state.time * ws.speed * (0.6 + absW * 1.6) * dir;
      const sx = (((ws.x + travel) % 1.2 + 1.2) % 1.2 - 0.1) * w;
      const sy = ws.y * h + Math.sin(state.time * 2.2 + ws.phase) * 7;
      const len = ws.len * (0.7 + absW * 0.9) * dir;

      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(sx + len * 0.5, sy - 4, sx + len, sy);
      ctx.stroke();
    }
  }

  function drawStone(st, idx, dawn) {
    const sx = gezToWorldX(st.gez);
    const sy = getGroundY(sx);
    const sh = st.height;
    const isTarget = idx === state.activeTargetIdx && !st.conquered;

    if (isTarget) {
      const pulse = prefersReducedMotion ? 0.7 : (0.55 + 0.45 * Math.sin(state.time * 3.2));
      const beaconGrad = ctx.createLinearGradient(sx, sy - sh - 170, sx, sy);
      beaconGrad.addColorStop(0, 'rgba(255, 190, 107, 0)');
      beaconGrad.addColorStop(0.55, `rgba(244, 123, 62, ${0.18 * pulse})`);
      beaconGrad.addColorStop(1, `rgba(255, 190, 107, ${0.44 * pulse})`);

      ctx.fillStyle = beaconGrad;
      ctx.fillRect(sx - 11, sy - sh - 170, 22, 170 + sh);

      ctx.save();
      ctx.translate(sx, sy);
      ctx.scale(1, 0.28);
      ctx.strokeStyle = `rgba(255, 190, 107, ${0.42 + 0.25 * pulse})`;
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.arc(0, 0, st.tolerance * 2.45, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = `rgba(126, 240, 230, ${0.45 + 0.25 * pulse})`;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(0, 0, BULL_TOLERANCE_GEZ * 2.45, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    } else {
      const haloGrad = ctx.createLinearGradient(sx, sy - sh - 34, sx, sy);
      haloGrad.addColorStop(0, 'rgba(92, 135, 255, 0)');
      haloGrad.addColorStop(1, st.conquered ? 'rgba(42, 161, 152, 0.45)' : 'rgba(92, 135, 255, 0.28)');
      ctx.strokeStyle = haloGrad;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(sx, sy - sh - 32);
      ctx.lineTo(sx, sy);
      ctx.stroke();
    }

    const ribbonY = sy - sh - 4;
    const ribbonLen = 11 + Math.abs(state.wind) * (st.windMult || 1) * 10;
    const ribbonDir = state.wind >= 0 ? 1 : -1;
    const rWave = prefersReducedMotion ? 0 : Math.sin(state.time * 6 + idx) * 2.4;
    ctx.strokeStyle = st.conquered ? '#7ef0e6' : '#f47b3e';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(sx, ribbonY);
    ctx.quadraticCurveTo(
      sx + ribbonDir * ribbonLen * 0.5,
      ribbonY - 2 + rWave,
      sx + ribbonDir * ribbonLen,
      ribbonY + 2 - rWave
    );
    ctx.stroke();

    ctx.fillStyle = st.conquered ? '#1a4a52' : lerpColor('#17264a', '#243d78', dawn);
    ctx.fillRect(sx - 9, sy - 4, 18, 4);
    ctx.fillRect(sx - 7.2, sy - 8, 14.4, 4);

    const bodyColor = st.conquered
      ? lerpColor('#1f6e6a', '#2aa198', 0.5 + dawn * 0.4)
      : (isTarget ? lerpColor('#2d498a', '#4872d9', 0.5 + dawn * 0.4) : lerpColor('#1e3260', '#2e5099', 0.35 + dawn * 0.4));
    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.moveTo(sx - 5.8, sy - 8);
    ctx.lineTo(sx - 4.6, sy - sh + 11);
    ctx.lineTo(sx + 4.6, sy - sh + 11);
    ctx.lineTo(sx + 5.8, sy - 8);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#132244';
    ctx.fillRect(sx - 3.8, sy - sh + 8.5, 7.6, 2.5);

    // ★ Tam isabet (±7 gez) ile vurulan taşların boynunda kalıcı altın-turkuaz çift bilezik işareti
    if (st.bull) {
      ctx.fillStyle = '#ffbe6b';
      ctx.fillRect(sx - 4.7, sy - sh + 12.2, 9.4, 1.8);
      ctx.fillStyle = '#7ef0e6';
      ctx.fillRect(sx - 4.8, sy - sh + 15.2, 9.6, 1.6);
    }

    ctx.fillStyle = bodyColor;
    const capY = sy - sh + 8.5;
    ctx.beginPath();
    if (st.cap === 'yuvarlak') {
      // Yuvarlak başlık
      ctx.arc(sx, capY - 4.8, 5.5, 0, Math.PI * 2);
    } else if (st.cap === 'lale') {
      // Bursa lalesi başlık
      ctx.moveTo(sx - 5, capY);
      ctx.quadraticCurveTo(sx - 6.2, capY - 6, sx, capY - 10.5);
      ctx.quadraticCurveTo(sx + 6.2, capY - 6, sx + 5, capY);
      ctx.closePath();
    } else if (st.cap === 'kubbe') {
      // Geniş yarım küre kubbe
      ctx.arc(sx, capY - 1, 5.4, Math.PI, 0);
      ctx.closePath();
    } else if (st.cap === 'kubbe') {
      // Kubbe tepe çubuğu ve küresi
      ctx.fillRect(sx - 0.6, sy - sh - 7.5, 1.2, 5.5);
      ctx.beginPath();
      ctx.arc(sx, sy - sh - 5.2, 2.0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(sx, sy - sh - 5, st.conquered ? 3.2 : 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = isTarget ? '#ffbe6b' : (st.conquered ? '#7ef0e6' : 'rgba(243, 245, 251, 0.80)');
    ctx.font = `${isTarget || st.conquered ? '700' : '600'} 11px -apple-system, BlinkMacSystemFont, sans-serif`;
    ctx.textAlign = 'center';
    ctx.save();
    ctx.strokeStyle = 'rgba(42,161,152,0.64)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(sx, sy - sh + 12); ctx.lineTo(sx + 3, sy - sh + 16);
    ctx.lineTo(sx, sy - sh + 20); ctx.lineTo(sx - 3, sy - sh + 16);
    ctx.closePath(); ctx.stroke();
    ctx.restore();
    ctx.fillText(translate("{0} gez", [st.gez]), sx, sy + 18);

    ctx.fillStyle = isTarget ? '#ffd49e' : (st.conquered ? '#7ef0e6' : 'rgba(255, 190, 107, 0.72)');
    ctx.font = '10px -apple-system, BlinkMacSystemFont, sans-serif';
    const statusPrefix = st.bull ? '★ ' : (st.conquered ? '✓ ' : (isTarget ? '◎ ' : ''));
    ctx.fillText(`${statusPrefix}${st.name}`, sx, sy + 31);
  }

  // İlk 30 Saniye Görsel Öğretici (Oyuncu hiçbir metin okumadan basılı tutup 4.0 sn'de bırakacağını görür)
  function drawFirst30sVisualCoach(ax, ay) {
    if (state.hasInteractedOnce || state.arrowIndex > 0 || state.phase !== 'IDLE') return;

    const cx = ax + 10;
    const cy = ay - 47;
    const idealR = clamp(Math.min(state.width, state.height) * 0.115, 40, 60);
    // 5.2 saniyelik döngü: 0..4.0 sn basılı tutma (halka büyür), 4.0..4.5 sn altın parlama (bırak!), 4.5..5.2 sn dinlenme
    const cycle = prefersReducedMotion ? 4.0 : state.time % 5.2;
    const isReleaseMoment = cycle >= 3.85 && cycle <= 4.55;
    const prog = clamp(cycle / 4.0, 0, 1);
    const ghostR = 12 + prog * (idealR - 12);

    ctx.save();
    // Referans dış çember
    ctx.strokeStyle = isReleaseMoment ? 'rgba(255, 190, 107, 0.65)' : 'rgba(92, 135, 255, 0.26)';
    ctx.lineWidth = isReleaseMoment ? 2.0 : 1.2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(cx, cy, idealR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Tepede 4.0 sn Altın Kıvam Eşik Kemeri (Adım 36)
    ctx.strokeStyle = isReleaseMoment ? 'rgba(126, 240, 230, 0.85)' : 'rgba(255, 190, 107, 0.55)';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(cx, cy, idealR, -Math.PI / 2 - 0.34, -Math.PI / 2 + 0.08);
    ctx.stroke();

    // Büyüyen hayalet nefes halkası
    if (cycle <= 4.6) {
      ctx.strokeStyle = isReleaseMoment ? 'rgba(255, 190, 107, 0.82)' : 'rgba(110, 155, 255, 0.45)';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.arc(cx, cy, ghostR, 0, Math.PI * 2);
      ctx.stroke();

      // Hayalet ok uçuş kavisi önizlemesi
      const targetX = gezToWorldX(STONES[0].gez);
      const targetY = getGroundY(targetX);
      const arcPeak = Math.min(115, state.height * 0.24);
      ctx.strokeStyle = isReleaseMoment ? 'rgba(255, 190, 107, 0.35)' : 'rgba(92, 135, 255, 0.16)';
      ctx.lineWidth = 1.3;
      ctx.setLineDash([5, 6]);
      ctx.beginPath();
      ctx.moveTo(cx + 18, cy);
      ctx.quadraticCurveTo((cx + targetX) * 0.5, cy - arcPeak * prog, cx + 18 + (targetX - cx - 18) * prog, lerp(cy, targetY, prog));
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Okçunun üstünde görsel basılı tutma / bırakma rozeti
    const pillX = Math.max(state.cameraX + 94, cx + 28);
    const pillY = cy - idealR - 20;
    ctx.fillStyle = isReleaseMoment ? 'rgba(48, 34, 14, 0.90)' : 'rgba(8, 14, 28, 0.88)';
    ctx.strokeStyle = isReleaseMoment ? '#ffbe6b' : 'rgba(92, 135, 255, 0.48)';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(pillX - 82, pillY - 13, 164, 25, 12.5);
    } else {
      ctx.rect(pillX - 82, pillY - 13, 164, 25);
    }
    ctx.fill();
    ctx.stroke();

    // Sol tarafta nabız gibi basılı tutma noktası
    ctx.fillStyle = isReleaseMoment ? '#ffbe6b' : '#5c87ff';
    ctx.beginPath();
    ctx.arc(pillX - 66, pillY, isReleaseMoment ? 4.5 : (2.8 + prog * 1.4), 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = isReleaseMoment ? '#ffd49e' : '#f3f5fb';
    ctx.font = '600 11.5px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = 'center';
    const coachTxt = isReleaseMoment
      ? translate("4.0 sn Doldu • Bırak!")
      : translate("Basılı Tut ({0} / 4.0 sn)", [(prog * 4.0).toFixed(1)]);
    ctx.fillText(coachTxt, pillX + 6, pillY + 3.5);
    ctx.restore();
  }

  function drawArcher() {
    const ax = getArcherWorldX() - state.recoilOffset * 2.5;
    const ay = getGroundY(ax);
    const d = clamp(state.drawAmount, 0, 1.18);
    const effectiveAim = state.aimAngleDeg + state.tremorDeg;
    const aimRad = (effectiveAim * Math.PI) / 180;
    const targetStone = getActiveTargetStone();

    // İlk 30 saniye görsel öğretici
    drawFirst30sVisualCoach(ax, ay);

    if (state.phase === 'INHALE' || state.phase === 'FLIGHT') {
      const cx = ax + 10;
      const cy = ay - 47;
      const idealR = clamp(Math.min(state.width, state.height) * 0.115, 40, 60);

      // İlk iki taşta (!blindWind) nefes halkası üzerinde önerilen hedef açı çentiği (Adım 33)
      if (state.phase === 'INHALE' && !targetStone.blindWind) {
        const hintRad = (targetStone.hintDeg * Math.PI) / 180;
        const hAngle = -hintRad * 0.85;
        const hx = cx + Math.cos(hAngle) * idealR;
        const hy = cy + Math.sin(hAngle) * idealR;
        ctx.save();
        ctx.fillStyle = 'rgba(255, 190, 107, 0.82)';
        ctx.beginPath();
        ctx.arc(hx, hy, 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      if (state.phase === 'INHALE' && state.lastShot) {
        const prevRad = (state.lastShot.aimDeg * Math.PI) / 180;
        const notchAngle = -prevRad * 0.85;
        const nx1 = cx + Math.cos(notchAngle) * (idealR - 7);
        const ny1 = cy + Math.sin(notchAngle) * (idealR - 7);
        const nx2 = cx + Math.cos(notchAngle) * (idealR + 10);
        const ny2 = cy + Math.sin(notchAngle) * (idealR + 10);

        ctx.save();
        ctx.strokeStyle = 'rgba(126, 240, 230, 0.62)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(nx1, ny1);
        ctx.lineTo(nx2, ny2);
        ctx.stroke();

        ctx.fillStyle = 'rgba(126, 240, 230, 0.78)';
        ctx.font = '600 9.5px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.textAlign = 'left';
        const prevWind = state.lastShot.windDriftGez || 0;
        const prevWindStr = Math.abs(prevWind) >= 4 ? translate(" • Rüzgâr {0}{1}g", [prevWind > 0 ? '+' : '', prevWind]) : '';
        ctx.fillText(translate("Önceki: {0}° ({1}g{2})", [Math.round(state.lastShot.aimDeg), state.lastShot.gez, prevWindStr]), nx2 + 5, ny2 + 3);
        ctx.restore();
      }

      const bWin = targetStone.breathWin || 0.45;
      const diff = Math.abs(state.inhaleDuration - IDEAL_INHALE);
      const isGolden = state.phase === 'INHALE' && diff <= bWin;
      const isStrained = state.phase === 'INHALE' && state.inhaleDuration > 4.35;

      ctx.strokeStyle = isStrained
        ? 'rgba(232, 93, 42, 0.78)'
        : (isGolden ? 'rgba(255, 190, 107, 0.78)' : 'rgba(92, 135, 255, 0.38)');
      ctx.lineWidth = (isGolden || isStrained) ? 2.3 : 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, idealR, 0, Math.PI * 2);
      ctx.stroke();

      // Nefes Halkası Tepesinde Daralan Altın Kıvam Eşik Kemeri (4.0 ± breathWin - Adım 36)
      if (state.phase === 'INHALE') {
        const winFrac = clamp(bWin / IDEAL_INHALE, 0.05, 0.18);
        const zoneStart = -Math.PI / 2 + Math.PI * 2 * (1 - winFrac);
        const zoneEnd = -Math.PI / 2;
        ctx.save();
        ctx.strokeStyle = isGolden ? 'rgba(126, 240, 230, 0.88)' : 'rgba(255, 190, 107, 0.48)';
        ctx.lineWidth = isGolden ? 4.2 : 3.2;
        ctx.beginPath();
        ctx.arc(cx, cy, idealR, zoneStart, zoneEnd);
        ctx.stroke();

        // Saat 12 (Tam 4.0 sn Tam İsabet Noktası) elmas/daire işareti
        ctx.fillStyle = isGolden ? '#7ef0e6' : '#ffbe6b';
        ctx.beginPath();
        ctx.arc(cx, cy - idealR, isGolden ? 2.8 : 2.1, 0, Math.PI * 2);
        ctx.fill();

        // Saat 12'nin sağında 4.35 sn Kor-Turuncu Yorgunluk/Titreme Sınırı Çentiği (Adım 39)
        const strainAngle = -Math.PI / 2 + Math.PI * 2 * ((4.35 - IDEAL_INHALE) / IDEAL_INHALE);
        const sx1 = cx + Math.cos(strainAngle) * (idealR - 4);
        const sy1 = cy + Math.sin(strainAngle) * (idealR - 4);
        const sx2 = cx + Math.cos(strainAngle) * (idealR + 4);
        const sy2 = cy + Math.sin(strainAngle) * (idealR + 4);
        ctx.strokeStyle = isStrained ? '#ff6e40' : 'rgba(232, 93, 42, 0.72)';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(sx1, sy1);
        ctx.lineTo(sx2, sy2);
        ctx.stroke();

        // 4.0 sn aşıldığında saat 12'den 4.35 sn sınırına doğru akan kor-turuncu aşım yayı
        if (state.inhaleDuration > IDEAL_INHALE) {
          const overFrac = clamp((state.inhaleDuration - IDEAL_INHALE) / IDEAL_INHALE, 0, 0.25);
          ctx.strokeStyle = '#e85d2a';
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.arc(cx, cy, idealR, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * overFrac);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (state.phase === 'INHALE') {
        const arcProg = clamp(state.inhaleDuration / IDEAL_INHALE, 0, 1);
        ctx.strokeStyle = isStrained ? '#e85d2a' : (isGolden ? '#ffbe6b' : '#5c87ff');
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(cx, cy, idealR, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * arcProg);
        ctx.stroke();
      }

      let rMain = 14;
      if (state.phase === 'INHALE') {
        const ratio = Math.min(1.25, state.inhaleDuration / IDEAL_INHALE);
        rMain = 12 + ratio * (idealR - 12);
      } else if (state.phase === 'FLIGHT' && state.activeArrow) {
        const exhaleRatio = Math.max(0, 1 - state.activeArrow.elapsed / state.activeArrow.flightDuration);
        rMain = 12 + exhaleRatio * (idealR - 12);
      }

      const breathGlow = ctx.createRadialGradient(cx, cy, 2, cx, cy, Math.max(8, rMain));
      breathGlow.addColorStop(0, 'rgba(92, 135, 255, 0)');
      breathGlow.addColorStop(0.7, isStrained ? 'rgba(232, 93, 42, 0.14)' : (isGolden ? 'rgba(255, 190, 107, 0.11)' : 'rgba(92, 135, 255, 0.08)'));
      breathGlow.addColorStop(1, isStrained ? 'rgba(232, 93, 42, 0.32)' : (isGolden ? 'rgba(255, 190, 107, 0.28)' : 'rgba(92, 135, 255, 0.22)'));
      ctx.fillStyle = breathGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(8, rMain), 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = isStrained ? 'rgba(232, 93, 42, 0.95)' : (isGolden ? 'rgba(255, 200, 128, 0.95)' : 'rgba(110, 155, 255, 0.82)');
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(6, rMain), 0, Math.PI * 2);
      ctx.stroke();

      if (!prefersReducedMotion) {
        const rippleR = Math.max(6, rMain * 0.76);
        ctx.strokeStyle = isGolden ? 'rgba(255, 190, 107, 0.34)' : 'rgba(92, 135, 255, 0.26)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(cx, cy, rippleR, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (state.phase === 'INHALE') {
        const shownGez = targetStone.blindWind ? state.pureGez : state.estimatedGez;
        const estDiff = Math.abs(state.estimatedGez - targetStone.gez);
        const onTarget = !targetStone.blindWind && estDiff <= targetStone.tolerance;

        ctx.font = '600 12px -apple-system, BlinkMacSystemFont, sans-serif';
        const prefix = targetStone.blindWind ? translate("Saf ~") : '~';
        let blindWindTag = '';
        if (targetStone.blindWind) {
          const absW = Math.abs(state.wind);
          if (absW > 0.52) blindWindTag = state.wind >= 0 ? translate(" • →→ Poyraz") : translate(" • ←← Lodos");
          else if (absW > 0.14) blindWindTag = state.wind >= 0 ? translate(" • → Poyraz") : translate(" • ← Lodos");
          else blindWindTag = translate(" • Sakin");
        }
        const labelStr = `${Math.round(effectiveAim)}° • ${prefix}${shownGez}/${targetStone.gez}g${blindWindTag}${onTarget ? ' ◎' : ''}`;
        const pillW = Math.max(156, Math.ceil(ctx.measureText(labelStr).width) + 24);
        const pillX = clamp(cx + 28, state.cameraX + pillW / 2 + 10, state.cameraX + state.width - pillW / 2 - 10);
        const pillY = cy - idealR - 20;

        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
        ctx.shadowBlur = 12;
        ctx.shadowOffsetY = 4;

        ctx.fillStyle = isStrained
          ? 'rgba(58, 20, 18, 0.94)'
          : (onTarget ? 'rgba(14, 52, 56, 0.94)' : 'rgba(7, 12, 25, 0.92)');
        ctx.strokeStyle = isStrained
          ? '#e85d2a'
          : (onTarget ? '#2aa198' : (isGolden ? '#ffbe6b' : 'rgba(110, 152, 255, 0.55)'));
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        if (ctx.roundRect) {
          ctx.roundRect(pillX - pillW / 2, pillY - 13, pillW, 25, 12.5);
        } else {
          ctx.rect(pillX - pillW / 2, pillY - 13, pillW, 25);
        }
        ctx.fill();
        ctx.shadowColor = 'transparent';
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = isStrained ? '#ffb09c' : (onTarget ? '#7ef0e6' : (isGolden ? '#ffd49e' : '#f3f5fb'));
        ctx.textAlign = 'center';
        ctx.fillText(labelStr, pillX, pillY + 3.5);
      } else if (state.phase === 'FLIGHT' && state.activeArrow) {
        // FLIGHT (Nefes Veriş) sırasında bırakış süresi ve uyum yüzdesi mikro-notu (Adım 39)
        const arr = state.activeArrow;
        const flightProg = clamp(arr.elapsed / Math.max(0.1, arr.flightDuration), 0, 1);
        const noteAlpha = clamp(1 - Math.max(0, flightProg - 0.45) * 1.8, 0, 0.92);
        if (noteAlpha > 0.04) {
          const hPct = Math.round(arr.harmony * 100);
          const noteStr = translate("{0}{1} sn • %{2} uyum", [arr.isAhenk ? '★ ' : '', arr.pullSec.toFixed(1), hPct]);
          ctx.save();
          ctx.globalAlpha = noteAlpha;
          ctx.font = '600 10.5px -apple-system, BlinkMacSystemFont, sans-serif';
          const nw = Math.ceil(ctx.measureText(noteStr).width) + 20;
          const nx = Math.max(state.cameraX + nw / 2 + 12, cx + 18);
          const ny = cy - idealR - 16;
          ctx.fillStyle = 'rgba(7, 12, 25, 0.84)';
          ctx.strokeStyle = arr.isAhenk ? '#7ef0e6' : 'rgba(255, 190, 107, 0.52)';
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          if (ctx.roundRect) {
            ctx.roundRect(nx - nw / 2, ny - 10, nw, 20, 10);
          } else {
            ctx.rect(nx - nw / 2, ny - 10, nw, 20);
          }
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = arr.isAhenk ? '#7ef0e6' : '#ffd49e';
          ctx.textAlign = 'center';
          ctx.fillText(noteStr, nx, ny + 3.5);
          ctx.restore();
        }
      }
    }

    // B) Okçu Silüeti (Canlı Nefes Göğüs/Omuz Hareketiyle)
    let breathLift = 0;
    if (!prefersReducedMotion) {
      if (state.phase === 'INHALE') {
        breathLift = clamp(state.inhaleDuration / IDEAL_INHALE, 0, 1) * 1.6;
      } else if (state.phase === 'FLIGHT' && state.activeArrow) {
        breathLift = Math.max(0, 1 - state.activeArrow.elapsed / state.activeArrow.flightDuration) * 1.6;
      } else {
        breathLift = Math.sin(state.time * 1.4) * 0.4;
      }
    }
    const coatSway = prefersReducedMotion ? 0 : Math.sin(state.time * 2.2) * state.wind * 3.5;
    ctx.fillStyle = '#050913';
    ctx.strokeStyle = '#050913';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.moveTo(ax - 5, ay - 22);
    ctx.lineTo(ax - 7, ay);
    ctx.moveTo(ax + 4, ay - 22);
    ctx.lineTo(ax + 7, ay);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(ax - 6, ay - 50 - breathLift);
    ctx.lineTo(ax + 6, ay - 50 - breathLift);
    ctx.lineTo(ax + 8, ay - 24);
    ctx.quadraticCurveTo(ax + 9 + coatSway * 0.4, ay - 14, ax + 8 + coatSway * 0.2, ay - 20);
    ctx.lineTo(ax - 7 + coatSway * 0.2, ay - 20);
    ctx.quadraticCurveTo(ax - 8, ay - 20, ax - 6, ay - 50 - breathLift);
    ctx.closePath();
    ctx.fill();

    // Beldeki Tirkeş ve Kalan Okların Yelek (Tüy) Uçları (Atış yaptıkça azalır, 10. okta boşalır)
    ctx.strokeStyle = '#243d78';
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.moveTo(ax - 3, ay - 30);
    ctx.lineTo(ax - 12, ay - 19);
    ctx.stroke();

    const activeBowArrow = (state.phase === 'IDLE' || state.phase === 'INHALE' || state.phase === 'SETTLE') ? 1 : 0;
    const quiverCount = clamp(TOTAL_ARROWS - state.arrowIndex - activeBowArrow, 0, TOTAL_ARROWS - 1);
    if (quiverCount > 0) {
      ctx.save();
      for (let qi = 0; qi < quiverCount; qi++) {
        const qSpread = (qi - (quiverCount - 1) * 0.5) * 0.95;
        const qx1 = ax - 11.5 + qSpread * 0.45;
        const qy1 = ay - 20.5 - qi * 0.35;
        const qx2 = ax - 15.8 + qSpread;
        const qy2 = ay - 25.2 - qi * 0.45;
        ctx.strokeStyle = qi === quiverCount - 1 ? '#ffbe6b' : 'rgba(255, 190, 107, 0.72)';
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.moveTo(qx1, qy1);
        ctx.lineTo(qx2, qy2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Baş ve Başlık (Ok uçarken veya yay gerilirken baş oku/nişanı takip eder - Adım 29 & 32)
    let headTilt = 0;
    if (!prefersReducedMotion) {
      if (state.phase === 'FLIGHT' && state.activeArrow) {
        headTilt = clamp(state.activeArrow.angle * 0.25, -0.22, 0.16);
      } else if (state.phase === 'INHALE') {
        headTilt = -aimRad * 0.16;
      }
    }
    const headPivotX = ax;
    const headPivotY = ay - 56 - breathLift;
    ctx.save();
    ctx.translate(headPivotX, headPivotY);
    ctx.rotate(headTilt);

    ctx.fillStyle = '#050913';
    ctx.beginPath();
    ctx.arc(0, -2, 6.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = 'rgba(244, 123, 62, 0.72)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(ax + 5, ay - 27 - breathLift * 0.4);
    ctx.quadraticCurveTo(ax + 8 + coatSway * 0.6, ay - 22, ax + 9.5 + coatSway * 1.1, ay - 16.5);
    ctx.stroke();

    // C) Kurulu Yay (C-Refleks Türk Yayı)
    const shoulderX = ax + 3;
    const shoulderY = ay - 46 - breathLift;

    ctx.save();
    ctx.translate(shoulderX, shoulderY);
    ctx.rotate(-aimRad * 0.85 - state.recoilOffset * 0.06);

    const bowX = 18;
    const drawPx = d * 18;

    ctx.strokeStyle = '#091124';
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(bowX, 0);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-2, 1);
    ctx.lineTo(-4 - drawPx * 0.65, 5);
    ctx.lineTo(bowX - 5 - drawPx, 0);
    ctx.stroke();

    ctx.save();
    ctx.translate(bowX, 0);

    const tipX = -4 - d * 10.5;
    const tipY = 26 - d * 3.2;
    const kasanX = 10 - d * 4.5;
    const kasanY = 15 - d * 1.2;

    ctx.strokeStyle = state.strainAmount > 0.1 ? '#e85d2a' : '#f47b3e';
    ctx.lineWidth = 2.9;
    ctx.beginPath();
    ctx.moveTo(5, 0);
    ctx.bezierCurveTo(8, -6, kasanX, -kasanY, tipX + 3, -tipY + 3.5);
    ctx.quadraticCurveTo(tipX, -tipY + 1, tipX - 1.5, -tipY);
    ctx.moveTo(5, 0);
    ctx.bezierCurveTo(8, 6, kasanX, kasanY, tipX + 3, tipY - 3.5);
    ctx.quadraticCurveTo(tipX, tipY - 1, tipX - 1.5, tipY);
    ctx.stroke();

    ctx.strokeStyle = '#ffbe6b';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(4.6, -2.5);
    ctx.lineTo(4.6, 2.5);
    ctx.stroke();

    let vibOffset = 0;
    if (state.stringVibTime < 0.55 && !prefersReducedMotion) {
      vibOffset = Math.sin(state.stringVibTime * 68) * Math.exp(-state.stringVibTime * 9) * 7.5;
    }
    const nockX = -4 - drawPx + vibOffset;

    ctx.strokeStyle = 'rgba(243, 245, 251, 0.85)';
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(tipX - 1.5, -tipY);
    ctx.lineTo(nockX, 0);
    ctx.lineTo(tipX - 1.5, tipY);
    ctx.stroke();

    if (state.phase === 'INHALE') {
      const zihgirGolden = Math.abs(state.inhaleDuration - IDEAL_INHALE) <= (targetStone.breathWin || 0.45);
      ctx.fillStyle = zihgirGolden ? '#fff3d1' : '#ffbe6b';
      ctx.beginPath();
      ctx.arc(nockX, 0, zihgirGolden ? 2.8 : 2.4, 0, Math.PI * 2);
      ctx.fill();

      // Zihgir (Başparmak Okçu Yüzüğü) Altın Kıvam Yıldız Parıltısı
      if (zihgirGolden) {
        const sparkR = prefersReducedMotion ? 5.5 : (5.0 + Math.sin(state.time * 12) * 1.6);
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 224, 150, 0.9)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(nockX - sparkR, 0);
        ctx.lineTo(nockX + sparkR, 0);
        ctx.moveTo(nockX, -sparkR);
        ctx.lineTo(nockX, sparkR);
        ctx.stroke();
        ctx.restore();
      }
    } else if (state.recoilOffset > 0.22 && !prefersReducedMotion) {
      ctx.save();
      ctx.strokeStyle = `rgba(126, 240, 230, ${clamp(state.recoilOffset, 0, 0.85)})`;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(nockX, 0, 4.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    if (state.phase === 'IDLE' || state.phase === 'INHALE' || state.phase === 'SETTLE') {
      const arrowTipX = 25 - drawPx * 0.15;
      ctx.strokeStyle = '#ffbe6b';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(nockX, 0);
      ctx.lineTo(arrowTipX, 0);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(arrowTipX + 4, 0);
      ctx.lineTo(arrowTipX - 1, -2.2);
      ctx.lineTo(arrowTipX - 1, 2.2);
      ctx.closePath();
      ctx.fill();

      if (state.phase === 'INHALE' || state.phase === 'IDLE' || state.phase === 'SETTLE') {
        const isInhale = state.phase === 'INHALE';
        const onTarget = !targetStone.blindWind && Math.abs(state.estimatedGez - targetStone.gez) <= targetStone.tolerance;
        const flashBoost = state.preAimFlashTime > 0 ? clamp(state.preAimFlashTime, 0, 1) * 0.42 : 0;
        const baseAlpha = isInhale ? 1.0 : (0.45 + flashBoost);
        const windCurve = targetStone.blindWind ? 0 : state.wind * 0.14;
        for (let i = 1; i <= 5; i++) {
          const a = Math.max(0.06, (isInhale ? (onTarget ? 0.65 : 0.52) : 0.36) - i * (isInhale ? 0.09 : 0.055)) * baseAlpha;
          ctx.fillStyle = (isInhale && onTarget)
            ? `rgba(126, 240, 230, ${a})`
            : `rgba(255, 190, 107, ${a})`;
          ctx.beginPath();
          ctx.arc(arrowTipX + 8 + i * (10 + windCurve * i), i * i * 0.38, (isInhale && onTarget) ? 1.8 : 1.45, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    ctx.restore();
    ctx.restore();

    // IDLE / SETTLE Ön-Nişan Derece Rozeti (Okçu ↑/↓ veya wheel ile açıyı değiştirdiğinde yay üstünde parlar - Adım 30 & 33)
    if ((state.phase === 'IDLE' || state.phase === 'SETTLE') && (state.hasInteractedOnce || state.preAimFlashTime > 0)) {
      const badgeAlpha = state.preAimFlashTime > 0 ? clamp(0.55 + state.preAimFlashTime * 0.45, 0, 0.96) : 0.52;
      const hintAligned = !targetStone.blindWind && Math.abs(state.targetAimDeg - targetStone.hintDeg) <= 1.2;
      const degLabel = `${Math.round(state.targetAimDeg)}°${hintAligned ? ' ◎' : ''}`;
      const bw = hintAligned ? 46 : 36;
      ctx.save();
      ctx.globalAlpha = badgeAlpha;
      const bx = ax + 36;
      const by = ay - 66;
      ctx.fillStyle = hintAligned ? 'rgba(14, 52, 56, 0.90)' : 'rgba(7, 12, 25, 0.86)';
      ctx.strokeStyle = hintAligned ? '#7ef0e6' : (state.preAimFlashTime > 0 ? '#ffbe6b' : 'rgba(110, 152, 255, 0.45)');
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(bx - bw / 2, by - 9, bw, 18, 9);
      } else {
        ctx.rect(bx - bw / 2, by - 9, bw, 18);
      }
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = hintAligned ? '#7ef0e6' : (state.preAimFlashTime > 0 ? '#ffd49e' : '#f3f5fb');
      ctx.font = '600 10.5px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(degLabel, bx, by + 3.5);
      ctx.restore();
    }
  }

  function drawActiveArrow(arrow) {
    if (arrow.trail.length > 1) {
      for (let i = 1; i < arrow.trail.length; i++) {
        const p0 = arrow.trail[i - 1];
        const p1 = arrow.trail[i];
        const ratio = i / arrow.trail.length;
        const alpha = ratio * (arrow.isAhenk ? 0.78 : 0.55);
        ctx.strokeStyle = arrow.isAhenk
          ? `rgba(126, 240, 230, ${alpha})`
          : `rgba(255, 190, 107, ${alpha})`;
        ctx.lineWidth = 1.3 + ratio * 1.4;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.stroke();
      }
    }

    ctx.save();
    ctx.translate(arrow.x, arrow.y);
    ctx.rotate(arrow.angle);

    ctx.strokeStyle = '#ffbe6b';
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.moveTo(-22, 0);
    ctx.lineTo(8, 0);
    ctx.stroke();

    ctx.fillStyle = arrow.isAhenk ? '#2aa198' : '#5c87ff';
    ctx.beginPath();
    ctx.moveTo(-22, 0);
    ctx.lineTo(-27, -3.5);
    ctx.lineTo(-17, 0);
    ctx.lineTo(-27, 3.5);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(12, 0);
    ctx.lineTo(6, -2.6);
    ctx.lineTo(6, 2.6);
    ctx.closePath();
    ctx.fill();

    ctx.restore();

    // Ok Vadi Sis Kuşağından (0.48*h..0.67*h) Geçerken Oluşan Zarif Sis Yarılma Halkası (Adım 35)
    if (!prefersReducedMotion && state.height > 0) {
      const ny = arrow.y / state.height;
      if (ny >= 0.48 && ny <= 0.67) {
        const bandAlpha = Math.sin(((ny - 0.48) / 0.19) * Math.PI) * 0.28 * getActiveMorning().mistBoost;
        if (bandAlpha > 0.02) {
          ctx.save();
          ctx.strokeStyle = `rgba(215, 232, 255, ${clamp(bandAlpha, 0, 0.36)})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.ellipse(arrow.x - 4, arrow.y, 13, 3.6, arrow.angle * 0.35, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }
    }
  }

  function drawAtmosphericParticles(w, h, dawn) {
    if (prefersReducedMotion) return;
    const mode = getActiveMorning();

    if (mode.particleType === 'snow') {
      for (const pl of state.pollen) {
        const px = ((pl.x + state.time * pl.speedX * (0.6 + state.wind * 1.4)) % 1.0 + 1.0) % 1.0 * w;
        const py = ((pl.y + state.time * pl.speedY) % 1.0) * h;
        const sr = pl.r * 1.35;
        ctx.fillStyle = 'rgba(235, 246, 255, 0.22)';
        ctx.beginPath();
        ctx.arc(px, py, sr * 1.75, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(248, 252, 255, 0.72)';
        ctx.beginPath();
        ctx.arc(px, py, sr, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (mode.particleType === 'blossom') {
      for (const pl of state.pollen) {
        const px = ((pl.x + state.time * pl.speedX * (0.7 + state.wind * 1.3)) % 1.0 + 1.0) % 1.0 * w;
        const py = (0.28 + pl.y * 0.62) * h + Math.sin(state.time * 1.8 + pl.phase) * 14;
        const rot = state.time * 1.6 + pl.phase;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(rot);
        ctx.fillStyle = `rgba(255, 206, 214, ${0.42 + dawn * 0.28})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, pl.r * 1.9, pl.r * 0.95, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    } else if (mode.particleType === 'mist') {
      ctx.fillStyle = `rgba(205, 224, 248, ${0.09 + dawn * 0.08})`;
      for (let i = 0; i < state.pollen.length; i += 2) {
        const pl = state.pollen[i];
        const px = ((pl.x + state.time * pl.speedX * (0.35 + state.wind * 0.6)) % 1.0 + 1.0) % 1.0 * w;
        const py = (0.44 + pl.y * 0.36) * h + Math.sin(state.time * 0.9 + pl.phase) * 6;
        ctx.beginPath();
        ctx.ellipse(px, py, 24 + pl.r * 12, 2.2 + pl.r * 0.8, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      ctx.fillStyle = `rgba(255, 212, 155, ${0.22 + dawn * 0.24})`;
      for (const pl of state.pollen) {
        const px = ((pl.x + state.time * pl.speedX * (0.5 + state.wind)) % 1.0 + 1.0) % 1.0 * w;
        const py = (0.38 + pl.y * 0.48) * h + Math.sin(state.time * 1.4 + pl.phase) * 9;
        ctx.beginPath();
        ctx.arc(px, py, pl.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function drawValleyAndForeground(w, h, dawn) {
    drawWindCurrents(w, h);

    ctx.save();
    ctx.translate(-state.cameraX, 0);

    for (let i = 0; i < STONES.length; i++) {
      drawStone(STONES[i], i, dawn);
    }

    // Vadide "Kendi Baş Mesafesin" Nişanı (Geçmiş veya bu sabahtaki en uzak rekor izi)
    const shownBestGez = Math.max(defter.data.bestGez, state.sessionStartBestGez);
    if (shownBestGez >= 300) {
      const bx = gezToWorldX(shownBestGez);
      const by = getGroundY(bx);
      const nearAnyStone = STONES.some(st => Math.abs(st.gez - shownBestGez) < 34);
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 190, 107, 0.50)';
      ctx.lineWidth = 1.3;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx, by - 30);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = 'rgba(255, 190, 107, 0.80)';
      ctx.beginPath();
      ctx.arc(bx, by - 32, 2.0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 212, 158, 0.72)';
      ctx.font = '600 9.5px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(translate("En iyi atışın ({0}g)", [shownBestGez]), bx, nearAnyStone ? (by - 38) : (by + 16));
      ctx.restore();
    }

    const startWorldX = state.cameraX - 60;
    const endWorldX = state.cameraX + w + 60;

    const groundGrad = ctx.createLinearGradient(0, h * 0.72, 0, h);
    groundGrad.addColorStop(0, lerpColor('#081020', '#112242', dawn));
    groundGrad.addColorStop(1, '#04070f');
    ctx.fillStyle = groundGrad;

    ctx.beginPath();
    ctx.moveTo(startWorldX, h);
    for (let wx = startWorldX; wx <= endWorldX; wx += 22) {
      ctx.lineTo(wx, getGroundY(wx));
    }
    ctx.lineTo(endWorldX, h);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = `rgba(74, 122, 250, ${0.34 + dawn * 0.24})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let wx = startWorldX; wx <= endWorldX; wx += 22) {
      const gy = getGroundY(wx);
      if (wx === startWorldX) ctx.moveTo(wx, gy);
      else ctx.lineTo(wx, gy);
    }
    ctx.stroke();

    const isSpringMode = getActiveMorning().id === 'bahar';
    const grassColor = lerpColor('#1b305c', isSpringMode ? '#2b6a6c' : '#365eb2', dawn);
    ctx.strokeStyle = grassColor;
    ctx.fillStyle = `rgba(255, 190, 115, ${0.3 + dawn * 0.35})`;
    ctx.lineWidth = 1.25;
    for (const blade of state.grassMid) {
      if (blade.worldX < startWorldX || blade.worldX > endWorldX) continue;
      const by = getGroundY(blade.worldX);
      let arrowWake = 0;
      if (state.activeArrow) {
        const dx = Math.abs(state.activeArrow.x - blade.worldX);
        const dy = by - state.activeArrow.y;
        if (dx < 52 && dy < 75 && dy > -10) {
          arrowWake = (1 - dx / 52) * 14;
        }
      }
      const windBend = state.wind * 12 + arrowWake + (prefersReducedMotion ? 0 : Math.sin(state.time * 2.4 + blade.phase) * 3.8);
      const tipX = blade.worldX + windBend;
      const tipY = by - blade.h;
      ctx.beginPath();
      ctx.moveTo(blade.worldX, by);
      ctx.quadraticCurveTo(blade.worldX + windBend * 0.45, by - blade.h * 0.6, tipX, tipY);
      ctx.stroke();

      if (isSpringMode && blade.flowerType) {
        // Bursa Baharı sabahında vadi çiğdemleri ve gelincikleri (Adım 38)
        ctx.save();
        ctx.fillStyle = blade.flowerType === 'crocus' ? '#d4a6ff' : '#ff7b6b';
        ctx.beginPath();
        ctx.arc(tipX, tipY, 2.0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffdf78';
        ctx.beginPath();
        ctx.arc(tipX, tipY, 0.85, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (blade.hasSeed) {
        ctx.beginPath();
        ctx.arc(tipX, tipY, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Rüzgâr Bayrağı
    const flagX = getArcherWorldX() + 72;
    const flagY = getGroundY(flagX);
    ctx.strokeStyle = 'rgba(243, 245, 251, 0.55)';
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(flagX, flagY);
    ctx.lineTo(flagX, flagY - 48);
    ctx.stroke();

    ctx.fillStyle = '#ffbe6b';
    ctx.beginPath();
    ctx.arc(flagX, flagY - 49.5, 2.1, 0, Math.PI * 2);
    ctx.fill();

    const absWindFlag = Math.abs(state.wind);
    const flagLen = 22 + absWindFlag * 22;
    const flagDir = state.wind >= 0 ? 1 : -1;
    const waveFreq = 2.4 + absWindFlag * 7.5;
    const waveAmp = 0.8 + absWindFlag * 3.4;
    const droop = Math.max(0, (0.25 - absWindFlag) * 14);
    const wave1 = prefersReducedMotion ? 0 : Math.sin(state.time * waveFreq) * waveAmp;
    const wave2 = prefersReducedMotion ? 0 : Math.cos(state.time * (waveFreq * 0.86)) * (waveAmp * 0.8);

    ctx.fillStyle = '#f47b3e';
    ctx.beginPath();
    ctx.moveTo(flagX, flagY - 47);
    ctx.bezierCurveTo(
      flagX + flagDir * flagLen * 0.4, flagY - 46 + droop * 0.4 + wave1,
      flagX + flagDir * flagLen * 0.75, flagY - 43 + droop * 0.8 - wave2,
      flagX + flagDir * flagLen, flagY - 42 + droop + wave1 * 0.6
    );
    ctx.lineTo(flagX + flagDir * (flagLen - 4.5), flagY - 39.5 + droop + wave2 * 0.4);
    ctx.lineTo(flagX + flagDir * flagLen, flagY - 37 + droop - wave1 * 0.5);
    ctx.bezierCurveTo(
      flagX + flagDir * flagLen * 0.7, flagY - 38 + droop * 0.7 - wave2,
      flagX + flagDir * flagLen * 0.35, flagY - 38 + droop * 0.3 + wave1,
      flagX, flagY - 37
    );
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(255,212,158,0.45)';
    ctx.lineWidth = 0.7;
    ctx.beginPath(); ctx.moveTo(flagX,flagY-44);
    ctx.quadraticCurveTo(flagX+flagDir*flagLen*0.5,flagY-43+wave1,flagX+flagDir*(flagLen-3),flagY-40+droop);
    ctx.stroke();

    // Bayrak Direği Altında Diegetic Rüzgâr Sapma Etiketi (Adım 27)
    const activeTarget = getActiveTargetStone();
    const flagDriftGez = Math.round(state.wind * (activeTarget.windMult || 1.0) * 28);
    if (Math.abs(flagDriftGez) >= 4) {
      ctx.save();
      ctx.fillStyle = 'rgba(255, 212, 158, 0.76)';
      ctx.font = '600 9.5px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.textAlign = 'center';
      const dirTxt = flagDriftGez > 0 ? `+${flagDriftGez}g →` : `← ${flagDriftGez}g`;
      ctx.fillText(dirTxt, flagX, flagY + 14);
      ctx.restore();
    }

    // Saplanma Işık Halkaları
    for (const ef of state.landingEffects) {
      const p = clamp(ef.elapsed / ef.duration, 0, 1);
      const r = 4 + (ef.maxR - 4) * (1 - Math.pow(1 - p, 3));
      const alpha = (1 - p) * 0.88;

      ctx.save();
      ctx.translate(ef.x, ef.y);
      ctx.scale(1, 0.34);
      ctx.strokeStyle = ef.isBull
        ? `rgba(255, 190, 107, ${alpha})`
        : (ef.conquered ? `rgba(126, 240, 230, ${alpha})` : `rgba(92, 135, 255, ${alpha})`);
      ctx.lineWidth = ef.isBull ? 3.2 : (ef.conquered ? 2.6 : 1.9);
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();

      if (ef.isBull) {
        ctx.strokeStyle = `rgba(126, 240, 230, ${alpha * 0.85})`;
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.62, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      for (const d of ef.dust) {
        const dx = ef.x + d.vx * ef.elapsed;
        const dy = ef.y + d.vy * ef.elapsed + 14 * ef.elapsed * ef.elapsed;
        ctx.fillStyle = ef.conquered
          ? `rgba(126, 240, 230, ${alpha * 0.85})`
          : (ef.modeId === 'kar'
            ? `rgba(240, 248, 255, ${alpha * 0.88})`
            : (ef.modeId === 'bahar'
              ? `rgba(255, 206, 214, ${alpha * 0.85})`
              : `rgba(255, 200, 140, ${alpha * 0.8})`));
        ctx.beginPath();
        ctx.arc(dx, dy, d.r * (1 - p * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }

      // Taş vurulunca tepeden Gökyüzüne Süzülen Işık Kıvılcımı
      if (ef.conquered && ef.topX !== null && ef.topY !== null && !prefersReducedMotion) {
        const sparkY = ef.topY - p * 95;
        const sparkX = ef.topX + Math.sin(p * Math.PI * 3) * 6;
        ctx.fillStyle = ef.isBull ? `rgba(126, 240, 230, ${alpha})` : `rgba(255, 190, 107, ${alpha})`;
        ctx.beginPath();
        ctx.arc(sparkX, sparkY, 2.6 * (1 - p * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Servilerden Havalanan Ürken Kuşlar
    for (const sb of state.startledBirds) {
      const p = clamp(sb.elapsed / sb.duration, 0, 1);
      const alpha = (1 - p) * 0.85;
      const flap = prefersReducedMotion ? 2.0 : Math.sin(state.time * 14 + sb.phase) * 3.8;
      ctx.strokeStyle = `rgba(255, 210, 155, ${alpha})`;
      ctx.lineWidth = 1.35;
      ctx.beginPath();
      ctx.moveTo(sb.x - sb.span, sb.y - flap);
      ctx.quadraticCurveTo(sb.x - sb.span * 0.4, sb.y - 2, sb.x, sb.y);
      ctx.quadraticCurveTo(sb.x + sb.span * 0.4, sb.y - 2, sb.x + sb.span, sb.y - flap);
      ctx.stroke();
    }

    // İsabet ve Tam İsabet Duyuru Yazıları
    for (const fb of state.floatingBanners) {
      const p = clamp(fb.elapsed / fb.duration, 0, 1);
      const yLift = p * 28;
      const alpha = p < 0.15 ? p / 0.15 : (1 - Math.pow(p, 2));

      ctx.save();
      ctx.globalAlpha = clamp(alpha, 0, 1);
      ctx.fillStyle = fb.isBull ? '#ffbe6b' : '#ffd49e';
      ctx.font = '700 13px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(fb.text, fb.x, fb.y - yLift);

      ctx.fillStyle = '#7ef0e6';
      ctx.font = '600 11px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText(fb.sub, fb.x, fb.y - yLift + 15);
      ctx.restore();
    }

    // Saplanmış Oklar, Saplanma Mikro-Titreşimi (impactQuiver) ve Son Ok Mesafe Etiketi (Adım 41)
    for (let i = 0; i < state.landedArrows.length; i++) {
      const arr = state.landedArrows[i];
      const age = state.time - (arr.landedAt || 0);
      const quiver = (!prefersReducedMotion && age >= 0 && age < 0.45)
        ? Math.sin(age * 54) * Math.exp(-age * 8.5) * 0.085
        : 0;
      ctx.save();
      ctx.translate(arr.x, arr.y);
      ctx.rotate(arr.angle + quiver);
      ctx.strokeStyle = arr.isBull ? '#7ef0e6' : (arr.nearHit ? '#ffbe6b' : 'rgba(255, 190, 107, 0.72)');
      ctx.lineWidth = arr.isBull ? 2.2 : 1.8;
      ctx.beginPath();
      ctx.moveTo(-23, 0);
      ctx.lineTo(3, 0);
      ctx.stroke();

      ctx.fillStyle = arr.isBull ? '#ffbe6b' : (arr.nearHit ? '#2aa198' : '#2e5ce6');
      ctx.beginPath();
      ctx.moveTo(-23, 0);
      ctx.lineTo(-28, -3.5);
      ctx.lineTo(-19, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Son saplanan okun üzerinde zarif gez etiketi (vadi üzerinde anlık kalibrasyon)
      if (i === state.landedArrows.length - 1) {
        const nearStoneLabel = STONES.some(st => Math.abs(st.gez - arr.gez) < 24);
        const labelY = nearStoneLabel ? (arr.y - 26) : (arr.y + 15);
        ctx.save();
        ctx.fillStyle = arr.isBull ? '#7ef0e6' : '#ffd49e';
        ctx.font = '600 9.5px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${arr.gez}g`, arr.x - 6, labelY);
        ctx.restore();
      }
    }

    drawArcher();

    if (state.activeArrow) {
      drawActiveArrow(state.activeArrow);
    }

    ctx.restore();

    // Sağ Kenar Ufuk Pusulası (Aktif hedef taş ekranın sağ dışında kaldığında dar/mobil ekranlarda yön gösterir)
    const activeStone = getActiveTargetStone();
    if (!activeStone.conquered && (state.phase === 'IDLE' || state.phase === 'INHALE')) {
      const stoneScreenX = gezToWorldX(activeStone.gez) - state.cameraX;
      if (stoneScreenX > w - 18) {
        const compassY = getGroundY(gezToWorldX(activeStone.gez)) - 34;
        ctx.save();
        ctx.fillStyle = 'rgba(12, 20, 38, 0.84)';
        ctx.strokeStyle = 'rgba(255, 190, 107, 0.55)';
        ctx.lineWidth = 1.2;
        const cw = 84;
        const ch = 22;
        const cx = w - cw - 10;
        ctx.beginPath();
        if (ctx.roundRect) {
          ctx.roundRect(cx, compassY - ch / 2, cw, ch, 11);
        } else {
          ctx.rect(cx, compassY - ch / 2, cw, ch);
        }
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffd49e';
        ctx.font = '600 10.5px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`◎ ${activeStone.gez}g →`, cx + cw / 2, compassY + 3.5);
        ctx.restore();
      }
    }

    drawAtmosphericParticles(w, h, dawn);

    ctx.strokeStyle = '#03060c';
    ctx.lineWidth = 2.2;
    for (const fg of state.grassFore) {
      const fx = ((fg.xRatio * w - state.cameraX * 1.22) % (w + 40) + (w + 40)) % (w + 40) - 20;
      const bend = state.wind * 16 + (prefersReducedMotion ? 0 : Math.sin(state.time * 2.1 + fg.phase) * 4.5);
      ctx.beginPath();
      ctx.moveTo(fx, h);
      ctx.quadraticCurveTo(fx + bend * 0.4, h - fg.h * 0.55, fx + bend, h - fg.h);
      ctx.stroke();
    }
  }

  // --- ANA DÖNGÜ (60 FPS) ---
  let lastFrameTime = performance.now();

  function tick(now) {
    const frameInterval = Math.min(0.2, Math.max(0.001, (now - lastFrameTime) / 1000));
    const dt = Math.min(0.05, frameInterval);
    state.frameInterval = lerp(state.frameInterval, frameInterval, Math.min(1, dt * 3));
    lastFrameTime = now;
    state.time += dt;
    state.stringVibTime += dt;
    state.recoilOffset = Math.max(0, state.recoilOffset - dt * 4.5);
    state.preAimFlashTime = Math.max(0, state.preAimFlashTime - dt);

    const gustAmp = state.activeTargetIdx >= 2 ? (0.06 + state.activeTargetIdx * 0.035) : 0.02;
    const liveGust = prefersReducedMotion ? 0 : Math.sin(state.time * 1.15) * gustAmp;
    state.targetWind = clamp(state.baseWind + liveGust, -1.05, 1.05);

    state.wind = lerp(state.wind, state.targetWind, dt * 1.1);
    state.dawnProgress = lerp(state.dawnProgress, state.targetDawn, dt * 1.15);
    updateWindUI();

    sound.updateAmbience(state.wind, state.dawnProgress, state.time);
    if (state.time >= state.nextBirdSoundTime) {
      sound.playDawnBird();
      state.nextBirdSoundTime = state.time + lerp(10.5, 4.2, state.dawnProgress) + Math.random() * 4.5;
    }

    for (let i = state.landingEffects.length - 1; i >= 0; i--) {
      state.landingEffects[i].elapsed += dt;
      if (state.landingEffects[i].elapsed >= state.landingEffects[i].duration) {
        state.landingEffects.splice(i, 1);
      }
    }

    for (let i = state.floatingBanners.length - 1; i >= 0; i--) {
      state.floatingBanners[i].elapsed += dt;
      if (state.floatingBanners[i].elapsed >= state.floatingBanners[i].duration) {
        state.floatingBanners.splice(i, 1);
      }
    }

    for (let i = state.startledBirds.length - 1; i >= 0; i--) {
      const sb = state.startledBirds[i];
      sb.elapsed += dt;
      sb.x += sb.vx * dt;
      sb.y += sb.vy * dt;
      if (sb.elapsed >= sb.duration) {
        state.startledBirds.splice(i, 1);
      }
    }

    const targetDraw = state.phase === 'INHALE'
      ? Math.min(1.18, state.inhaleDuration / IDEAL_INHALE)
      : 0;
    [state.drawAmount, state.drawVel] = stepSpring(state.drawAmount, state.drawVel, targetDraw, 38, 11, dt);
    [state.aimAngleDeg, state.aimVel] = stepSpring(state.aimAngleDeg, state.aimVel, state.targetAimDeg, 65, 15, dt);

    if (state.phase === 'INHALE') {
      const tStone = getActiveTargetStone();
      const bWin = tStone.breathWin || 0.45;
      state.inhaleDuration = (now - state.inhaleStart) / 1000;

      // Uzun basılı tutma unutulursa (>10 sn) ok harcamadan yayı sakinlikle indir (Sağlamlık / Madde 7)
      if (state.inhaleDuration >= MAX_HOLD_AUTO_CANCEL_SEC) {
        cancelInhale(translate("Kol dinlendirildi • Yay ok harcanmadan gevşetildi"));
      } else {
        sound.updateBowDraw(state.inhaleDuration, bWin);

        if (state.inhaleDuration > 4.35) {
          state.strainAmount = clamp((state.inhaleDuration - 4.35) / 1.5, 0, 1);
          const tremorAmp = prefersReducedMotion ? 0.4 : (0.6 + state.strainAmount * 2.2);
          state.tremorDeg = (Math.sin(state.time * 26) * 0.65 + Math.cos(state.time * 41) * 0.35) * tremorAmp;
        } else {
          state.strainAmount = 0;
          state.tremorDeg = 0;
        }

        const diff = Math.abs(state.inhaleDuration - IDEAL_INHALE);
        const sigma = bWin * 2.2;
        const liveHarmony = Math.max(0.15, Math.exp(-(diff * diff) / (sigma * sigma)));
        const effectiveAim = clamp(state.aimAngleDeg + state.tremorDeg, 22, 50);

        const liveMetrics = computeShotMetrics(state.inhaleDuration, effectiveAim, liveHarmony, false);
        state.pureGez = liveMetrics.pureGez;
        state.liveWindDriftGez = liveMetrics.windDriftGez;
        state.estimatedGez = liveMetrics.finalGez;

        if (state.inhaleDuration > 4.35) {
          guideCardEl.classList.remove('golden');
          guideCardEl.classList.add('strain');
        } else if (diff <= bWin) {
          guideCardEl.classList.remove('strain');
          guideCardEl.classList.add('golden');
        } else {
          guideCardEl.classList.remove('golden', 'strain');
        }

        if (!state.peakChimePlayed && state.inhaleDuration >= 3.92 && state.inhaleDuration <= 4.25) {
          state.peakChimePlayed = true;
          sound.playPeakChime();
          haptics.pulse(12);
        }

        const s = state.inhaleDuration.toFixed(1);
        if (state.inhaleDuration > 4.35) {
          setGuideMain(translate("Kol yoruluyor, yay titriyor! ({0} sn) • Hemen bırak", [s]));
          setGuideSub(translate("4.0 sn'lik altın pencere aşıldı • İptal için Esc veya sağ tık"));
        } else if (diff <= bWin) {
          setGuideMain(translate("★ Tam kıvamında! ({0} / 4.0 sn) • {1}° açı", [s, Math.round(effectiveAim)]));
          setGuideSub(tStone.blindWind
            ? translate("Rüzgârsız mesafe ~{0} gez • Rüzgâr etkisini ({1}{2}g) hesaba kattıysan bırak!", [state.pureGez, state.liveWindDriftGez >= 0 ? '+' : '', state.liveWindDriftGez])
            : translate("◎ {0} ({1} gez • ±{2} gez) hizasında! Şimdi bırak", [tStone.name, tStone.gez, tStone.tolerance]));
        } else {
          setGuideMain(translate("Nefes alınıyor... ({0} / 4.0 sn) • {1}° açı", [s, Math.round(effectiveAim)]));
          setGuideSub(tStone.blindWind
            ? translate("{0} (±{1} gez) • Rüzgârsız ~{2} gez (Rüzgârı sağ üstten oku)", [tStone.tier, tStone.tolerance, state.pureGez])
            : translate("Hedef: {0} ({1} gez • ±{2} gez) • Dikey sürükle veya ↑/↓ ile açı ver", [tStone.name, tStone.gez, tStone.tolerance]));
        }
      }
    } else if (state.phase === 'FLIGHT' && state.activeArrow) {
      const arr = state.activeArrow;
      arr.elapsed += dt;
      const t = Math.min(1, arr.elapsed / arr.flightDuration);
      const easeT = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const prevX = arr.x;
      const prevY = arr.y;

      arr.x = lerp(arr.startX, arr.endX, easeT);
      const arcFactor = 0.244 * Math.tan(arr.angleRad);
      const arcHeight = Math.min(315, (arr.endX - arr.startX) * arcFactor);
      const parabola = 4 * t * (1 - t) * arcHeight;
      arr.y = lerp(arr.startY, arr.endY, t) - parabola;
      arr.angle = Math.atan2(arr.y - prevY, Math.max(0.1, arr.x - prevX));

      arr.trail.push({ x: arr.x, y: arr.y });
      if (arr.trail.length > 28) arr.trail.shift();

      // Ok servilerin yakınından geçerken ağaç tepesinden 1-2 kuş havalanır
      if (!prefersReducedMotion && arr.startledTreeSet && arr.startledTreeSet.size < 2) {
        const arrScreenX = arr.x - state.cameraX;
        state.cypressTrees.forEach((tree, tIdx) => {
          if (arr.startledTreeSet.has(tIdx)) return;
          const pFactor = tree.layer === 3 ? 0.19 : 0.11;
          const treeScreenX = tree.x * state.width - state.cameraX * pFactor;
          const treeTopY = state.height * 0.65 - 52 * tree.scale;
          if (Math.abs(arrScreenX - treeScreenX) < 34 && Math.abs(arr.y - treeTopY) < 95) {
            arr.startledTreeSet.add(tIdx);
            const worldTreeX = treeScreenX + state.cameraX;
            for (let b = 0; b < 2; b++) {
              state.startledBirds.push({
                x: worldTreeX + (b * 10 - 5),
                y: treeTopY + b * 6,
                vx: 38 + Math.random() * 28 + state.wind * 18,
                vy: -(32 + Math.random() * 24),
                span: 4.8 + b * 0.8,
                phase: Math.random() * Math.PI * 2,
                elapsed: 0,
                duration: 2.2
              });
            }
          }
        });
      }

      state.targetCameraX = Math.max(0, arr.x - state.width * 0.38);

      const rem = Math.max(0, arr.flightDuration - arr.elapsed).toFixed(1);
      setGuideMain(translate("Nefes veriliyor... ({0} sn) • {1} gez", [rem, worldXToGez(arr.x)]));

      if (t >= 1) {
        const finishedArrow = state.activeArrow;
        state.activeArrow = null;
        completeShot(finishedArrow);
      }
    } else if (state.phase === 'SETTLE') {
      state.settleElapsed += dt;
      if (state.settleElapsed >= 1.35) {
        state.phase = 'IDLE';
        state.targetCameraX = 0;
      }
    }

    // Çekişte mekânsal geri bildirim: okçu etrafında en çok %6 yaklaş.
    // Aynı fizik döngüsü; ayrı rAF, DOM ölçümü ve filtre yok.
    const zoomTarget = state.phase === 'INHALE' && state.frameInterval <= 1 / 40 ? 1 + 0.06 * clamp(state.inhaleDuration / IDEAL_INHALE, 0, 1) : 1;
    if (prefersReducedMotion) {
      state.cameraX = state.targetCameraX = state.cameraVel = 0;
      state.cameraZoom = 1;
      state.cameraZoomVel = 0;
    } else {
      [state.cameraZoom, state.cameraZoomVel] = stepSpring(state.cameraZoom, state.cameraZoomVel, zoomTarget, 38, 11, dt);
    }
    const isReturning = state.targetCameraX === 0 && state.phase !== 'FLIGHT';
    const camStiff = isReturning ? 15.0 : 25.0;
    const camDamp = isReturning ? 7.6 : 9.8;
    [state.cameraX, state.cameraVel] = stepSpring(state.cameraX, state.cameraVel, state.targetCameraX, camStiff, camDamp, dt);

    // Yakınlaşma compositing katmanında: tuvaldeki gradyan/geometri ölçeklenerek yeniden çizilmez.
    if (zoomTarget === 1 && Math.abs(state.cameraZoom - 1) < 0.0001 && Math.abs(state.cameraZoomVel) < 0.0001) {
      state.cameraZoom = 1;
      state.cameraZoomVel = 0;
    }
    const sceneTransform = state.cameraZoom === 1 ? 'none' : `scale(${state.cameraZoom.toFixed(5)})`;
    if (canvas.style.transform !== sceneTransform) canvas.style.transform = sceneTransform;
    drawSky(state.width, state.height, state.dawnProgress);
    drawUludagAndBursa(state.width, state.height, state.dawnProgress);
    drawValleyAndForeground(state.width, state.height, state.dawnProgress);

    requestAnimationFrame(tick);
  }

  document.querySelector('#traditionNote summary').addEventListener('click', (e) => {
    if (e.detail > 0) e.currentTarget.blur();
  });

  function changeLanguage(e) {
    e.stopPropagation();
    if (e.detail > 0) e.currentTarget.blur();
    language = language === 'tr' ? 'en' : 'tr';
    try { localStorage.setItem(LANGUAGE_KEY, language); } catch (e) {}
    localizeDocument();
    sound.updateUI();
    renderQuiverUI();
    state.lastWindLabelCache = '';
    updateWindUI();
    if (endModalEl.classList.contains('visible')) showEndOfDayModal(true);
    else if (state.phase === 'FLIGHT' && state.activeArrow) setGuideSub(translate('Ok {0}° açıyla Uludağ vadisinde süzülüyor', [Math.round(state.activeArrow.aimDeg)]));
    else if (state.phase !== 'INHALE') {
      const st = getActiveTargetStone();
      setGuideMain(translate('Hedef: {0} ({1} gez)', [st.name, st.gez]));
      setGuideSub(translate('4 sn\'de bırak • Açı: sürükle ya da ↑/↓'));
    }
    // localizeDocument metni güncelledi; değişiklik önbelleği de aynı dilde başlar.
    guideMainCache = guideMainEl.textContent;
    guideSubCache = guideSubEl.textContent;
    srStatusEl.textContent = '';
  }
  for (const id of ['languageToggleBtn', 'endLanguageToggleBtn']) {
    document.getElementById(id).addEventListener('click', changeLanguage);
  }

  localizeDocument();
  sound.updateUI();
  guideMainCache = guideMainEl.textContent;
  guideSubCache = guideSubEl.textContent;
  defter.load();
  state.morningIdx = defter.data.lastMorningIdx % MORNING_MODES.length;
  state.sessionStartBestGez = defter.data.bestGez;
  resize();
  initSceneElements();
  renderQuiverUI();
  updateWindUI();
  requestAnimationFrame(tick);
})();
