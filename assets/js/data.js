/* ==========================================================================
   DATA.JS - FILE YANG PERLU KAMU UBAH UNTUK MENGISI WEBSITE

   Cara mengisi:
   1. Ganti setiap tulisan "[ISI: ...]" dengan data aslimu.
   2. Teks ditulis dengan tanda kutip, contoh: "Tipe 30/60".
   3. Angka ditulis TANPA tanda kutip, contoh: 60 (bukan "60").
      Satuan (m², Rp) ditambahkan otomatis oleh website.
   4. Mau menambah item (tipe rumah, fasilitas, foto)? Salin satu blok
      { ... }, lalu tempel di bawahnya. Jangan lupa tanda koma di antaranya.
      Mau menghapus? Hapus satu blok { ... } beserta komanya.
   ========================================================================== */

const DATA_PERUMAHAN = {

  // ----- Hero (bagian paling atas) -----
  namaDepan: "Krajan",
  namaBelakang: "Permai",
  tagline: "Perumahan subsidi yang nyaman dan terjangkau",

  // ----- 1. Tipe rumah -----
  // luasTanah dan luasBangunan: angka dalam m²   (contoh: 60)
  // kamarTidur dan kamarMandi : angka            (contoh: 2)
  // harga                     : angka dalam rupiah, tanpa titik (contoh: 166000000)
  tipeRumah: [
    {
      nama: "Type 30",
      luasTanah: "60m²",
      luasBangunan: "30m²",
      kamarTidur: "2",
      kamarMandi: "1",
      harga: "166.000.000"
    },
    {
      nama: "Type 27",
      luasTanah: "66m²",
      luasBangunan: "27m²",
      kamarTidur: "2",
      kamarMandi: "1",
      harga: "166.000.000"
    },
     {
      nama: "Type 24",
      luasTanah: "72m²",
      luasBangunan: "24m²",
      kamarTidur: "2",
      kamarMandi: "1",
      harga: "166.000.000"
    },

  ],

  // ----- 2. Fasilitas -----
  // ikon boleh dipilih salah satu dari:
  //   "umum", "keamanan", "air", "listrik", "jalan", "taman", "ibadah", "parkir"
  fasilitas: [
    { nama: "Taman Bermain", ikon: "taman" },
    { nama: "Air Bersih", ikon: "air" },
    { nama: "Listrik", ikon: "listrik" },
    { nama: "Musholla", ikon: "ibadah " }
  ],

  // ----- 3. Foto rumah -----
  // file       : alamat foto, contoh "assets/img/galeri/rumah-1.jpg"
  //              (taruh fotomu di folder assets/img/galeri/)
  // keterangan : tulisan singkat di bawah foto saat diperbesar
  // Selama file masih kosong (""), kotak placeholder yang tampil.
  foto: [
   { file: "gambar/GambarPerumahan/rumah2.jpeg", keterangan: "..." },
    { file: "gambar/GambarPerumahan/rumah3.jpeg", keterangan: "..." },
    { file: "gambar/GambarPerumahan/rumah4.jpeg", keterangan: "..." },
    { file: "gambar/GambarPerumahan/rumah5.jpeg", keterangan: "..." },
      ],

  // ----- 4. Contact person -----
  kontak: {
    nama: "M. Thoriq",
    // Nomor WhatsApp: tulis angka saja dengan awalan 62 (tanpa 0, +, atau spasi).
    // Contoh: "6281234567890". Selama belum diisi benar, tombol WhatsApp belum aktif.
    whatsapp: "6281217829093",
    // Pesan yang sudah tertulis saat chat WhatsApp terbuka
    pesanAwal: "Halo, saya tertarik dengan Krajan Permai"
  },

  // ----- 5. Lokasi -----
  lokasi: {
    alamat: "8M4W+G3W, Kandangan, Bulukandang, Kec. Prigen, Pasuruan, Jawa Timur 67157",
    // Cara dapat link: buka Google Maps > cari lokasi > Bagikan > Sematkan peta >
    // Salin HTML. Boleh tempel seluruh kode <i ...> atau hanya isi src="...".
    petaEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.902255232808!2d112.69261777404785!3d-7.69363847618481!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7d7005d1e7cdb%3A0xa4eb4b8225f3477!2sPerumahan%20Krajan%20Permai!5e0!3m2!1sid!2sid!4v1796623012670!5m2!1sid!2sid"
  }
}
