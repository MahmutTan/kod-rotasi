const kurslar = {
  web: {
    ad: 'Web Geliştirme',
    sure: '12 hafta',
    gun: 'Pazartesi ve Çarşamba, 19.00',
    baslangic: '1 Şubat 2027',
    ucret: '9.500 ₺',
    program: ['1-3. hafta: HTML ve CSS', '4-6. hafta: Bootstrap ile duyarlı tasarım', '7-10. hafta: JavaScript', '11-12. hafta: Bitirme projesi ve yayın']
  },
  tasarim: {
    ad: 'Arayüz Tasarımı',
    sure: '8 hafta',
    gun: 'Salı, 19.00',
    baslangic: '2 Şubat 2027',
    ucret: '6.500 ₺',
    program: ['1-2. hafta: Renk, yazı ve boşluk', '3-5. hafta: Figma ile ekran çizimi', '6-8. hafta: Tıklanabilir uygulama taslağı']
  },
  mobil: {
    ad: 'Mobil Uygulama',
    sure: '14 hafta',
    gun: 'Cumartesi, 10.00',
    baslangic: '6 Şubat 2027',
    ucret: '11.000 ₺',
    program: ['1-4. hafta: JavaScript ve React temelleri', '5-9. hafta: React Native ekranları', '10-12. hafta: Veri kaydetme', '13-14. hafta: Bitirme projesi']
  },
  python: {
    ad: 'Python ile Programlama',
    sure: '10 hafta',
    gun: 'Perşembe, 19.00',
    baslangic: '4 Şubat 2027',
    ucret: '7.500 ₺',
    program: ['1-3. hafta: Değişken, koşul ve döngü', '4-6. hafta: Fonksiyon ve dosyalar', '7-10. hafta: Küçük oyun ve araç projeleri']
  },
  veri: {
    ad: 'Veri Analizi',
    sure: '10 hafta',
    gun: 'Pazar, 10.00',
    baslangic: '7 Şubat 2027',
    ucret: '8.000 ₺',
    program: ['1-3. hafta: Tablo temizleme', '4-7. hafta: Grafik hazırlama', '8-10. hafta: Rapor ve sunum']
  },
  sunucu: {
    ad: 'Sunucu Tarafı',
    sure: '12 hafta',
    gun: 'Cuma, 19.00',
    baslangic: '5 Şubat 2027',
    ucret: '9.500 ₺',
    program: ['1-4. hafta: Node.js temelleri', '5-8. hafta: Veritabanı ve API', '9-12. hafta: Giriş sistemi ve yayın']
  }
};

const html = document.documentElement;
const temaButonu = document.getElementById('temaButonu');

function temaUygula(tema) {
  html.setAttribute('data-bs-theme', tema);
  temaButonu.firstElementChild.className = tema === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
}

temaUygula(html.getAttribute('data-bs-theme'));

temaButonu.addEventListener('click', () => {
  const yeniTema = html.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
  localStorage.setItem('tema', yeniTema);
  temaUygula(yeniTema);
});

const menu = document.getElementById('anaMenu');

menu.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (olay) => {
    if (!menu.classList.contains('show')) return;
    olay.preventDefault();
    const hedef = document.querySelector(link.getAttribute('href'));
    menu.addEventListener('hidden.bs.offcanvas', () => hedef.scrollIntoView(), { once: true });
    bootstrap.Offcanvas.getInstance(menu).hide();
  });
});

const yukariCik = document.getElementById('yukariCik');

window.addEventListener('scroll', () => {
  yukariCik.classList.toggle('d-none', window.scrollY < 300);
});

const filtreButonlari = document.querySelectorAll('[data-filtre]');

filtreButonlari.forEach((buton) => {
  buton.addEventListener('click', () => {
    filtreButonlari.forEach((b) => {
      b.classList.toggle('active', b === buton);
      b.setAttribute('aria-pressed', b === buton);
    });
    document.getElementById('seciliAlan').textContent = buton.textContent;
    document.querySelectorAll('[data-tur]').forEach((kart) => {
      const goster = buton.dataset.filtre === 'hepsi' || buton.dataset.filtre === kart.dataset.tur;
      kart.classList.toggle('d-none', !goster);
    });
  });
});

const mesaj = document.getElementById('mesaj');

function sayaciGuncelle() {
  document.getElementById('sayac').textContent = `${mesaj.value.length} / ${mesaj.maxLength}`;
}

mesaj.addEventListener('input', sayaciGuncelle);

const kayitModal = document.getElementById('kayitModal');
const kursSecimi = document.getElementById('kursSecimi');

function ozetiGoster() {
  const kurs = kurslar[kursSecimi.value];
  document.getElementById('ozetSure').textContent = kurs.sure;
  document.getElementById('ozetGun').textContent = kurs.gun;
  document.getElementById('ozetBaslangic').textContent = kurs.baslangic;
  document.getElementById('ozetUcret').textContent = kurs.ucret;
  document.getElementById('ozetProgram').innerHTML = kurs.program
    .map((satir) => `<li><i class="bi bi-check2 text-primary me-2"></i>${satir}</li>`)
    .join('');
}

kursSecimi.addEventListener('change', ozetiGoster);

kayitModal.addEventListener('show.bs.modal', (olay) => {
  kursSecimi.value = olay.relatedTarget?.dataset.kurs || 'web';
  ozetiGoster();
});

document.getElementById('formaGec').addEventListener('click', () => {
  document.getElementById('konu').value = 'kayit';
  mesaj.value = `${kurslar[kursSecimi.value].ad} kursuna kayıt olmak istiyorum.`;
  sayaciGuncelle();
  kayitModal.addEventListener('hidden.bs.modal', () => {
    document.getElementById('iletisim').scrollIntoView();
    document.getElementById('adSoyad').focus({ preventScroll: true });
  }, { once: true });
  bootstrap.Modal.getInstance(kayitModal).hide();
});

const form = document.querySelector('.needs-validation');
const formSonucu = bootstrap.Toast.getOrCreateInstance('#formSonucu');

form.addEventListener('submit', (olay) => {
  olay.preventDefault();
  form.querySelectorAll('input, textarea').forEach((alan) => {
    alan.value = alan.value.trim();
  });
  const gecerli = form.checkValidity();
  form.classList.toggle('was-validated', !gecerli);
  if (gecerli) {
    form.reset();
    formSonucu.show();
  } else {
    formSonucu.hide();
    form.querySelector(':invalid').focus();
  }
  sayaciGuncelle();
});

const kodEkrani = document.getElementById('kodEkrani');

function koduYaz() {
  const gezgin = document.createTreeWalker(kodEkrani, NodeFilter.SHOW_TEXT);
  const parcalar = [];
  while (gezgin.nextNode()) {
    parcalar.push({ dugum: gezgin.currentNode, metin: gezgin.currentNode.textContent });
  }
  kodEkrani.style.minHeight = `${kodEkrani.offsetHeight}px`;
  parcalar.forEach((parca) => {
    parca.dugum.textContent = '';
  });
  let sira = 0;
  const sayac = setInterval(() => {
    const { dugum, metin } = parcalar[sira];
    dugum.textContent = metin.slice(0, dugum.textContent.length + 2);
    if (dugum.textContent.length === metin.length) sira += 1;
    if (sira === parcalar.length) clearInterval(sayac);
  }, 25);
}

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) koduYaz();
