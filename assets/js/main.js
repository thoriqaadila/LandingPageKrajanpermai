/* ==========================================================================
   MAIN.JS - mengisi halaman dari data.js, lalu mengatur menu dan galeri foto.
   Tidak memakai library (jQuery dan sejenisnya), hanya JavaScript biasa.
   Data yang kamu ubah ada di data.js, bukan di file ini.
   ========================================================================== */
(function () {
  'use strict';

  const D = DATA_PERUMAHAN; // seluruh data dari data.js

  /* ---------- Fungsi bantu kecil ---------- */

  // Apakah nilainya masih placeholder, misalnya "[ISI: harga tipe 1]"?
  function masihKosong(nilai) {
    return typeof nilai === 'string' && nilai.indexOf('[ISI') === 0;
  }

  // Isi teks ke elemen yang masih kosong.
  // Teks dimasukkan lewat textContent (aman), bukan innerHTML.
  // Kalau masih placeholder, teks diberi latar kuning supaya mudah terlihat.
  function isiTeks(elemen, nilai) {
    if (masihKosong(nilai)) {
      const tanda = document.createElement('span');
      tanda.className = 'placeholder';
      tanda.textContent = nilai;
      elemen.appendChild(tanda);
    } else {
      elemen.textContent = nilai;
    }
  }

  // Buat elemen HTML baru: buat('p', 'harga', 'Rp 1.000')
  function buat(tag, kelas, teks) {
    const e = document.createElement(tag);
    if (kelas) e.className = kelas;
    if (teks !== undefined) isiTeks(e, teks);
    return e;
  }

  // Tambah satuan kalau nilainya angka. Contoh: 60 -> "60 m²"
  // Kalau masih placeholder (teks), dibiarkan apa adanya.
  function denganSatuan(nilai, satuan) {
    if (typeof nilai !== 'number') return nilai;
    return satuan ? nilai + ' ' + satuan : String(nilai);
  }

  // Ubah angka jadi rupiah. Contoh: 166000000 -> "Rp 166.000.000"
  function rupiah(nilai) {
    if (typeof nilai !== 'number') return nilai;
    return 'Rp ' + nilai.toLocaleString('id-ID');
  }

  /* ---------- WhatsApp ---------- */

  // Buat link chat WhatsApp. Hasilnya null kalau nomor belum diisi dengan benar.
  function linkWA() {
    const nomor = String(D.kontak.whatsapp);
    // Nomor yang benar: hanya angka, diawali 62, total 10-15 angka.
    if (!/^62\d{8,13}$/.test(nomor)) return null;
    return 'https://wa.me/' + nomor + '?text=' + encodeURIComponent(D.kontak.pesanAwal);
  }

  // Pasang link ke semua tombol berclass "js-wa" (di hero dan di bagian Kontak)
  function pasangTombolWA() {
    const link = linkWA();
    document.querySelectorAll('.js-wa').forEach(function (tombol) {
      if (link) {
        tombol.href = link;
        tombol.target = '_blank';
        tombol.rel = 'noopener noreferrer'; // keamanan saat membuka tab baru
      } else {
        // Nomor belum diisi: tombol hanya menggulir ke bagian Kontak
        tombol.title = 'Nomor WhatsApp belum diisi di data.js';
      }
    });
  }

  /* ---------- Ikon fasilitas (gambar sederhana, digambar dengan garis) ---------- */

  const IKON = {
    umum: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
    keamanan: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/>',
    air: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
    listrik: '<path d="M13 3L5 13h6l-1 8 8-10h-6z"/>',
    jalan: '<path d="M8 3L5 21M16 3l3 18M12 4v3M12 10v4M12 17v3"/>',
    taman: '<circle cx="12" cy="9" r="5"/><path d="M12 14v7M9 21h6"/>',
    ibadah: '<path d="M5 21v-7a7 7 0 0 1 14 0v7M3 21h18M12 3v3"/>',
    parkir: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M10 16V8h3a2.5 2.5 0 0 1 0 5h-3"/>'
  };

  function buatIkon(nama) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    // Isi di bawah berasal dari daftar IKON di atas (bukan dari pengunjung), jadi aman.
    const kunci = Object.prototype.hasOwnProperty.call(IKON, nama) ? nama : 'umum';
    svg.innerHTML = IKON[kunci];
    return svg;
  }

  /* ---------- Mengisi tiap bagian halaman ---------- */

  // Nama perumahan dan judul tab
  function isiNama() {
   document.querySelectorAll('.js-nama-depan').forEach(function (e) { e.textContent = D.namaDepan; });
  document.querySelectorAll('.js-nama-belakang').forEach(function (e) { e.textContent = D.namaBelakang; });
    document.getElementById('heroTagline').textContent = D.tagline;
    document.title = D.namaDepan + " " + D.namaBelakang + " - Perumahan Subsidi";
  }

  // 1. Tipe rumah: satu kartu untuk setiap tipe
  function isiTipe() {
    const wadah = document.getElementById('daftarTipe');
    D.tipeRumah.forEach(function (tipe) {
      const kartu = buat('article', 'kartu-tipe');
      kartu.appendChild(buat('h3', '', tipe.nama));
      kartu.appendChild(buat('p', 'harga', rupiah(tipe.harga)));

      const spek = buat('dl', 'spek');
      [
        ['Luas tanah', denganSatuan(tipe.luasTanah, 'm²')],
        ['Luas bangunan', denganSatuan(tipe.luasBangunan, 'm²')],
        ['Kamar tidur', denganSatuan(tipe.kamarTidur, '')],
        ['Kamar mandi', denganSatuan(tipe.kamarMandi, '')]
      ].forEach(function (baris) {
        const item = buat('div');
        item.appendChild(buat('dt', '', baris[0]));
        item.appendChild(buat('dd', '', baris[1]));
        spek.appendChild(item);
      });

      kartu.appendChild(spek);
      wadah.appendChild(kartu);
    });
  }

  // 2. Fasilitas: ikon + nama
  function isiFasilitas() {
    const wadah = document.getElementById('daftarFasilitas');
    D.fasilitas.forEach(function (f) {
      const item = buat('li', 'item-fasilitas');
      const bulat = buat('span', 'ikon');
      bulat.appendChild(buatIkon(f.ikon));
      item.appendChild(bulat);
      item.appendChild(buat('span', '', f.nama));
      wadah.appendChild(item);
    });
  }

  // 3. Foto rumah: grid, klik untuk memperbesar
  const kotakFoto = document.getElementById('lightbox');

  function bukaFoto(foto) {
    const gambar = document.getElementById('lbGambar');
    gambar.src = foto.file;
    gambar.alt = foto.keterangan;
    document.getElementById('lbKeterangan').textContent = foto.keterangan;
    kotakFoto.showModal(); // tag <dialog>: Esc otomatis menutup
  }

  function isiFoto() {
    const wadah = document.getElementById('daftarFoto');
    D.foto.forEach(function (foto, i) {
      if (!foto.file) {
        // Foto belum ada: tampilkan kotak placeholder
        wadah.appendChild(buat('div', 'foto-item foto-kosong', '[ISI: foto ' + (i + 1) + ']'));
        return;
      }
      const tombol = buat('button', 'foto-item');
      tombol.type = 'button';
      tombol.setAttribute('aria-label', 'Perbesar foto: ' + foto.keterangan);
      const gambar = document.createElement('img');
      gambar.src = foto.file;
      gambar.alt = foto.keterangan;
      gambar.loading = 'lazy'; // foto dimuat saat hampir terlihat, hemat kuota
      tombol.appendChild(gambar);
      tombol.addEventListener('click', function () { bukaFoto(foto); });
      wadah.appendChild(tombol);
    });

    // Klik di mana saja (foto, latar gelap, atau tombol ×) menutup jendela foto
    kotakFoto.addEventListener('click', function () { kotakFoto.close(); });
  }

  // 4. Contact person: nama dan nomor
  function isiKontak() {
    isiTeks(document.getElementById('kontakNama'), D.kontak.nama);

    const nomor = String(D.kontak.whatsapp);
    const elemen = document.getElementById('kontakNomor');
    if (linkWA()) {
      // 6281234567890 -> "0812 3456 7890"
      elemen.textContent = ('0' + nomor.slice(2)).replace(/(\d{4})(?=\d)/g, '$1 ');
    } else if (masihKosong(nomor)) {
      isiTeks(elemen, nomor);
    } else {
      isiTeks(elemen, '[ISI: nomor WhatsApp belum benar, tulis seperti 6281234567890]');
    }
  }

  // 5. Lokasi: alamat dan peta Google Maps
  // Ambil alamat embed dari teks yang ditempel. Boleh berupa kode <iframe ...> utuh
  // atau hanya link-nya. Hanya alamat embed resmi Google Maps yang diterima.
  function ambilSrcPeta(teks) {
    if (typeof teks !== 'string') return null;
    const cocok = teks.match(/src\s*=\s*["']([^"']+)["']/i);
    const url = cocok ? cocok[1] : teks.trim();
    return url.indexOf('https://www.google.com/maps/embed') === 0 ? url : null;
  }

  function isiLokasi() {
    isiTeks(document.getElementById('lokasiAlamat'), D.lokasi.alamat);

    const kotak = document.getElementById('kotakPeta');
    const src = ambilSrcPeta(D.lokasi.petaEmbed);
    if (src) {
      const frame = document.createElement('iframe');
      frame.src = src;
      frame.title = 'Peta lokasi ' + D.nama;
      frame.loading = 'lazy';
      frame.referrerPolicy = 'no-referrer-when-downgrade';
      kotak.appendChild(frame);
    } else {
      kotak.classList.add('peta-kosong');
      isiTeks(kotak, masihKosong(D.lokasi.petaEmbed)
        ? D.lokasi.petaEmbed
        : '[ISI: link embed Google Maps belum benar, harus diawali https://www.google.com/maps/embed]');
    }
  }

  /* ---------- Menu di HP ---------- */

  function pasangMenu() {
    const tombol = document.getElementById('tombolMenu');
    const menu = document.getElementById('menu');

    function tutupMenu() {
      menu.classList.remove('buka');
      tombol.setAttribute('aria-expanded', 'false');
    }

    tombol.addEventListener('click', function () {
      const terbuka = menu.classList.toggle('buka');
      tombol.setAttribute('aria-expanded', String(terbuka));
    });
    // Menu menutup sendiri setelah salah satu link diklik
    menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', tutupMenu); });
  }

  /* ---------- Jalankan semuanya ---------- */

  isiNama();
  isiTipe();
  isiFasilitas();
  isiFoto();
  isiKontak();
  isiLokasi();
  pasangTombolWA();
  pasangMenu();
  document.getElementById('tahun').textContent = new Date().getFullYear();
})();

// Animasi: elemen muncul satu per satu saat terlihat di layar
function aktifkanAnimasi() {
  const daftar = document.querySelectorAll(
    '.judul-bagian, .kartu-tipe, .item-fasilitas, .foto-item'
  );

  const pengamat = new IntersectionObserver((hasil) => {
    hasil.forEach((h) => {
      if (h.isIntersecting) {
        h.target.classList.add('tampil');
        pengamat.unobserve(h.target); // cukup sekali, tidak diulang
      }
    });
  }, { threshold: 0.15 });

  daftar.forEach((el) => {
    // urutan elemen di dalam kelompoknya menentukan jedanya
    const urutan = Array.from(el.parentElement.children).indexOf(el);
    el.style.setProperty('--tunda', Math.min(urutan, 6) * 120 + 'ms');
    el.classList.add('muncul');
    pengamat.observe(el);
  });
}

aktifkanAnimasi();