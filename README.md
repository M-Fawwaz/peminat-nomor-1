# Peminat Nomor 1 Aprill — versi santai

Satu halaman web buat nge-express satu hal aja: **gue peminat & supporter nomor 1 Aprill**. Bahasanya santai pakai **gue–lu**, gak puitis-puitisan, gak kaku, dan **bukan** ajakan pacaran atau ungkapan perasaan yang frontal—ini murni halaman fan/supporter nomor 1.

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
| **Marquee** | Pita merah jalan: *Peminat Nomor 1 Aprill ★ orangnya ittu Aprill ★ Supporter setia ★ No. 001, asli* |
| **Kenapa nomor 1?** | Cuma satu kartu statement: **"Gak ada alasan rumit. Gue peminat nomor 1 lu."** dengan tulisan tangan *supporter setia, selamanya.* |
| **Pesan** | Amplop kuning interaktif. Dibuka, keluar catatan singkat dari supporter nomor 1: pengen dukung, gak minta jawaban, gak ada maksud lain. |
| **Kartu anggota** | Kartu biru-kuning yang bisa dibalik. Depan: identitas yang dipeminati & pemegang kartu. Belakang: **tugas & kewajiban peminat nomor 1**—dukung, dengerin, kasih ruang, gak maksa. |
| **Penutup** | "Udah, itu aja." + kotak **pengumuman sepihak: keputusan gue tetap nomor 1** (nggak perlu dijawab). Tombol **Cap resmi** memunculkan stempel **RESMI** dan konfeti bintang. |

## Interaksi

- **Amplop**: klik *Buka amplopnya* untuk membuka catatan; tombol *Lipat lagi* atau `Esc` untuk menutup. Saat terbuka, fokus dipindahkan ke judul catatan; saat tertutup, tombol amplop kembali fokus.
- **Kartu anggota**: klik kartu atau tombol *Balik kartunya* (bisa pakai keyboard `Enter`/`Spasi`). Bagian depan/belakang diatur lewat `aria-hidden` dan tombol toggle memakai `aria-pressed`.
- **Tombol Cap resmi**: cuma formalitas buat Seru-seruan—menampilkan stempel **RESMI**, konfeti, dan mengganti status lewat `aria-live`. Nggak ada permintaan jawaban atau keputusan dari pengunjung. Tombol memakai `aria-disabled` setelah dicap.
- **Navigasi**: link aktif mengikuti posisi scroll; header berubah gelap saat melewati bagian *Pesan*.
- **Reduced motion**: animasi, konfeti, dan transisi dimatikan otomatis bila pengguna memilih `prefers-reduced-motion`.
- Semua fitur utama bisa diakses lewat keyboard dan sudah dicek dengan `axe-core` (0 pelanggaran) serta `html-validate`.

## Struktur Folder

```text
untuk-aprill/
├── index.html
├── robots.txt
├── README.md
├── .nojekyll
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

- **Teks** ada di `index.html`. Semua panggilan untuk Aprill memakai **"lu"**, dan yang bicara memakai **"gue"**.
- **Warna & gaya** diatur lewat CSS variables di bagian atas `assets/css/styles.css`: `--paper`, `--ink`, `--red`, `--yellow`, `--blue`, `--pink`.
- **Font**: Bricolage Grotesque (judul), Instrument Serif italic (aksen), Caveat (tulisan tangan), Plus Jakarta Sans (body). Semuanya file lokal di `assets/fonts`.
- **Statement card** ada di `index.html` pada bagian `<!-- ===== KENAPA NOMOR 1? ===== -->`.
- **Catatan** ada di `index.html` pada bagian `<!-- ===== PESAN / LETTER ===== -->`.
- **Konfeti & interaksi** ada di `assets/js/main.js`.

---

Dibuat pakai niat, bukan template. **Peminat Nomor 1 Aprill · Supporter setia, selamanya.**
