# Peminat Nomor 1 Aprill — versi santai

Satu halaman web buat nge-express satu hal aja: **gw peminat nomor 1 Aprill**. Bahasanya santai pakai **gw–lu**, gak puitis-puitisan, dan gak kaku. Visualnya playful editorial: tipografi gede, warna berani (krem, merah, kuning, biru), kartu bergaya stiker, tanpa drama kelopak bunga atau surat bernuansa pernikahan.

Folder ini adalah **versi terbaru (v2)**. Versi lama yang romantis tetap disimpan sebagai arsip di `..\from-onedrive\untuk-aprill` dan tidak diubah.

## Link Live

**https://m-fawwaz.github.io/peminat-nomor-1/**

- Sudah di-deploy gratis lewat **GitHub Pages** dari repo publik [M-Fawwaz/peminat-nomor-1](https://github.com/M-Fawwaz/peminat-nomor-1).
- QR code siap kirim ada di `..\share\qr-peminat-nomor-1.png` (plus contoh template chat di `..\share\link.txt`).
- Halaman memasang `noindex, nofollow` + `robots.txt` supaya tidak muncul di mesin pencari.
- **Update isi:** edit file di folder ini, lalu `git add -A`, `git commit -m "update"`, `git push`. GitHub Pages akan build ulang otomatis dalam 1–2 menit.

## Cara Membuka Lokal

1. **Langsung** — klik dua kali `index.html` (semua font lokal, bisa dibuka offline).
2. **Server lokal** (opsional):

   ```bash
   cd untuk-aprill
   python -m http.server 8000
   ```

   Lalu buka `http://localhost:8000`.

Untuk membagikannya, unggah seluruh folder `untuk-aprill` ke hosting statis seperti GitHub Pages, Netlify, Vercel, atau hosting biasa.

## Isi Halaman

| Bagian | Isi |
| --- | --- |
| **Hero** | Judul besar **PEMINAT NOMOR 1 APRILL.**, kartu peminat dengan tulisan *Orangnya Ituu Aprill*, badge No. 1, dan catatan tangan *serius, bukan becanda.* |
| **Marquee** | Pita merah jalan: *Peminat Nomor 1 Aprill ★ orangnya ittu Aprill ★ Nggak ada niat pindah* |
| **Kenapa nomor 1?** | Cuma satu kartu statement: **"Gak ada alasan rumit. Gw suka aja sama lu."** dengan tulisan tangan *udah, gitu aja.* |
| **Pesan** | Amplop kuning interaktif. Dibuka, keluar surat pendek yang jujur dan santai (bukan surat cinta berlebihan). |
| **Kartu anggota** | Kartu biru-kuning yang bisa dibalik. Depan: identitas peminat & yang dipeminati. Belakang: "hak & kewajiban" pemegang kartu. |
| **Penutup** | "Udah, itu aja." + tombol **Terima, deh**. Kalau diklik, muncul stempel **DITERIMA** dan ledakan konfeti bintang. |

## Interaksi

- **Amplop**: klik *Buka amplopnya* untuk membuka surat; tombol *Lipat lagi* atau `Esc` untuk menutup. Saat terbuka, fokus dipindahkan ke judul surat; saat tertutup, tombol amplop kembali fokus.
- **Kartu anggota**: klik kartu atau tombol *Balik kartunya* (bisa pakai keyboard `Enter`/`Spasi`). Bagian depan/belakang diatur lewat `aria-hidden` dan tombol toggle memakai `aria-pressed`.
- **Tombol Terima, deh**: menampilkan stempel, konfeti, dan mengubah status lewat `aria-live`. Tombol memakai `aria-disabled` setelah diterima.
- **Navigasi**: link aktif mengikuti posisi scroll; header berubah gelap saat melewati bagian *Pesan*.
- **Reduced motion**: animasi, konfeti, dan transisi dimatikan otomatis bila pengguna memilih `prefers-reduced-motion`.
- Semua fitur utama bisa diakses lewat keyboard dan sudah dicek dengan `axe-core` (0 pelanggaran) serta `html-validate`.

## Struktur Folder

```text
untuk-aprill/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── styles.css
    ├── js/
    │   └── main.js
    └── fonts/
        ├── bricolage-grotesque-latin.woff2
        ├── caveat-latin.woff2
        ├── instrument-serif-italic-latin.woff2
        └── plus-jakarta-sans-latin.woff2
```

## Cara Mengubah Isi

- **Teks** ada di `index.html`. Semua panggilan untuk Aprill memakai **"lu"**, dan yang bicara memakai **"gw"**. Kalau mau ganti gaya bahasanya, cukup cari kata `lu` / `gw`.
- **Warna & gaya** diatur lewat CSS variables di bagian atas `assets/css/styles.css`: `--paper`, `--ink`, `--red`, `--yellow`, `--blue`, `--pink`.
- **Font**: Bricolage Grotesque (judul), Instrument Serif italic (aksen), Caveat (tulisan tangan), Plus Jakarta Sans (body). Semuanya file lokal di `assets/fonts`.
- **Surat** ada di `index.html` pada bagian `<!-- ===== PESAN / LETTER ===== -->`.
- **Statement card** ada di `index.html` pada bagian `<!-- ===== KENAPA NOMOR 1? ===== -->`.
- **Konfeti & interaksi** ada di `assets/js/main.js`.

---

Dibuat pakai niat, bukan template. **Peminat Nomor 1 Aprill · Orangnya Ituu Aprill.**
