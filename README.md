# Pencocokan String Naif: Iteratif vs Rekursif

## Cara menjalankan

```sh
npm install      # pasang dependensi
npm run dev      # server pengembangan (Vite)
npm test         # jalankan unit test (Vitest)
npm run build    # build produksi ke folder dist/
npm run preview  # pratinjau hasil build dari dist/
```

## Dua mode

Aplikasi membandingkan dua implementasi pencocokan string naif. Mode **iteratif** memakai dua loop bersarang: loop luar menggeser pola pada setiap posisi `i` di teks, dan loop dalam membandingkan karakter pola satu per satu. Mode **rekursif** menggantikan loop luar dengan pemanggilan fungsi: tiap pemanggilan memeriksa satu posisi lalu memanggil dirinya untuk posisi berikutnya. Kedua mode menghasilkan daftar posisi kecocokan yang sama; yang dibandingkan adalah jumlah perbandingan karakter dan waktu eksekusinya. Mode *Judul berita* memeriksa judul dari `public/titles.txt` satu per satu, mode *Gutenberg* memakai teks nyata dari `public/book.txt`, sedangkan mode sintetis membuat teks dan pola secara otomatis (kasus terburuk, kasus terbaik, atau acak).

## Batas ukuran rekursif

Kedalaman rekursi sama dengan jumlah posisi geser pada satu teks. Di mode judul berita itu paling banyak sekitar 100 (judul terpanjang 107 karakter), jadi seluruh 91.017 judul aman. Di mode Gutenberg dan sintetis teksnya satu string panjang, sehingga teks yang lebih panjang dari sekitar 6.000 karakter membuat rekursi stack overflow di Chrome dan Edge. Barisnya ditampilkan sebagai "dibatasi (stack)" dan iteratif tetap berjalan.

## Variabel yang diubah

Pada mode sintetis, pilih apakah yang diubah panjang teks `n` (dengan `m` tetap) atau panjang pola `m` (dengan `n` tetap). Mode judul berita dan Gutenberg hanya mengubah `n`.

## Aturan penghitungan perbandingan

Satu perbandingan dihitung setiap kali `text[i + j] === pattern[j]` dievaluasi, terlepas dari hasilnya. Jumlah perbandingan:

- **Kasus terburuk:** `(n - m + 1) * m`, misalnya teks `AAAA...A` dengan pola `AAA...AB`.
- **Kasus terbaik:** `n - m + 1`, karena karakter pertama pola langsung tidak cocok di setiap posisi.

Dengan `n` panjang teks dan `m` panjang pola.

Di mode judul berita, `n` adalah jumlah judul. Perbandingannya adalah jumlah perbandingan dari semua judul yang diperiksa, dan "Kecocokan" adalah jumlah kemunculan frasa. Pencarian membedakan huruf besar dan kecil.

## Sumber data (mode judul berita)

Data berasal dari dataset "Indonesian News Title" di Kaggle, berisi 91.017 judul berita berbahasa Indonesia. `public/titles.txt` hanya memuat kolom `title`, satu judul per baris, `n` = 1.000 berarti 1.000 judul pertama, dan nilai terbesarnya 91.017.

Untuk membuat ulang file tersebut, letakkan `indonesian-news-title.csv` di folder proyek lalu jalankan:

```sh
python -c "import csv; r=csv.DictReader(open('indonesian-news-title.csv',encoding='utf-8')); open('public/titles.txt','w',encoding='utf-8',newline='\n').write('\n'.join(' '.join(x['title'].split()) for x in r))"
```

## Sumber teks (mode Gutenberg)

`public/book.txt` berisi *Pride and Prejudice* karya Jane Austen (Project Gutenberg #1342, https://www.gutenberg.org/ebooks/1342). Header dan footer Project Gutenberg dihapus. Teks berada di domain publik di Amerika Serikat dan sebagian besar negara lain. Di mode ini `n` adalah jumlah karakter pertama novel, dihitung setelah baris digabung. Sebelum mencari, tanda petik melengkung disamakan dengan petik lurus, di teks maupun di frasa.
