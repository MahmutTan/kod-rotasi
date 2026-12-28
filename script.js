const kurslar = {
  web: { ad: 'Web Geliştirme', sure: '12 hafta', gun: 'Pazartesi ve Çarşamba, 19.00', baslangic: '1 Şubat 2027', ucret: '9.500 ₺' },
  tasarim: { ad: 'Arayüz Tasarımı', sure: '8 hafta', gun: 'Salı, 19.00', baslangic: '2 Şubat 2027', ucret: '6.500 ₺' },
  mobil: { ad: 'Mobil Uygulama', sure: '14 hafta', gun: 'Cumartesi, 10.00', baslangic: '6 Şubat 2027', ucret: '11.000 ₺' },
  python: { ad: 'Python ile Programlama', sure: '10 hafta', gun: 'Perşembe, 19.00', baslangic: '4 Şubat 2027', ucret: '7.500 ₺' },
  veri: { ad: 'Veri Analizi', sure: '10 hafta', gun: 'Pazar, 10.00', baslangic: '7 Şubat 2027', ucret: '8.000 ₺' },
  sunucu: { ad: 'Sunucu Tarafı', sure: '12 hafta', gun: 'Cuma, 19.00', baslangic: '5 Şubat 2027', ucret: '9.500 ₺' }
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

const filtreButonlari = document.querySelectorAll('[data-filtre]');

filtreButonlari.forEach((buton) => {
  buton.addEventListener('click', () => {
    filtreButonlari.forEach((b) => {
      b.classList.toggle('active', b === buton);
      b.setAttribute('aria-pressed', b === buton);
    });
    document.querySelectorAll('[data-tur]').forEach((kart) => {
      const goster = buton.dataset.filtre === 'hepsi' || buton.dataset.filtre === kart.dataset.tur;
      kart.classList.toggle('d-none', !goster);
    });
  });
});

const kayitModal = document.getElementById('kayitModal');
const kursSecimi = document.getElementById('kursSecimi');

function ozetiGoster() {
  const kurs = kurslar[kursSecimi.value];
  document.getElementById('ozetSure').textContent = kurs.sure;
  document.getElementById('ozetGun').textContent = kurs.gun;
  document.getElementById('ozetBaslangic').textContent = kurs.baslangic;
  document.getElementById('ozetUcret').textContent = kurs.ucret;
}

kursSecimi.addEventListener('change', ozetiGoster);

kayitModal.addEventListener('show.bs.modal', (olay) => {
  kursSecimi.value = olay.relatedTarget?.dataset.kurs || 'web';
  ozetiGoster();
});

document.getElementById('formaGec').addEventListener('click', () => {
  document.getElementById('konu').value = 'kayit';
  document.getElementById('mesaj').value = `${kurslar[kursSecimi.value].ad} kursuna kayıt olmak istiyorum.`;
  kayitModal.addEventListener('hidden.bs.modal', () => {
    document.getElementById('iletisim').scrollIntoView();
    document.getElementById('adSoyad').focus({ preventScroll: true });
  }, { once: true });
  bootstrap.Modal.getInstance(kayitModal).hide();
});

const form = document.querySelector('.needs-validation');
const formSonucu = document.getElementById('formSonucu');

form.addEventListener('submit', (olay) => {
  olay.preventDefault();
  form.querySelectorAll('input, textarea').forEach((alan) => {
    alan.value = alan.value.trim();
  });
  const gecerli = form.checkValidity();
  form.classList.toggle('was-validated', !gecerli);
  formSonucu.classList.toggle('d-none', !gecerli);
  if (gecerli) {
    form.reset();
  } else {
    form.querySelector(':invalid').focus();
  }
});
