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

Aplikasi membandingkan dua implementasi pencocokan string naif. Mode **iteratif** memakai dua loop bersarang: loop luar menggeser pola pada setiap posisi `i` di teks, dan loop dalam membandingkan karakter pola satu per satu. Mode **rekursif** menggantikan loop luar dengan pemanggilan fungsi `go(i + 1)` sehingga setiap posisi menjadi satu level rekursi. Kedua mode menghasilkan daftar posisi kecocokan yang sama; yang dibandingkan adalah jumlah perbandingan karakter dan waktu eksekusinya. Mode *Gutenberg* memakai teks nyata dari `public/book.txt`, sedangkan mode sintetis membuat teks dan pola secara otomatis (kasus terburuk, kasus terbaik, atau acak).

## Batas ukuran rekursif

Rekursi dibatasi pada `MAX_RECURSIVE_N = 3000` (nilai di `src/algo.js`) karena kedalaman tumpukan kira-kira sebanding dengan `n - m + 1`. Di atas batas ini mode rekursif tidak dijalankan agar tidak terjadi *stack overflow*.

## Variabel yang diubah

Pada mode sintetis, pilih apakah yang diubah panjang teks `n` (dengan `m` tetap) atau panjang pola `m` (dengan `n` tetap). Mode Gutenberg hanya mengubah `n`.

## Aturan penghitungan perbandingan

Satu perbandingan dihitung setiap kali `text[i + j] === pattern[j]` dievaluasi, terlepas dari hasilnya. Jumlah perbandingan:

- **Kasus terburuk:** `(n - m + 1) * m`, misalnya teks `AAAA...A` dengan pola `AAA...AB`.
- **Kasus terbaik:** `n - m + 1`, karena karakter pertama pola langsung tidak cocok di setiap posisi.

Dengan `n` panjang teks dan `m` panjang pola.

## Sumber teks (mode Gutenberg)

`public/book.txt` berisi *Pride and Prejudice* karya Jane Austen (Project Gutenberg #1342, https://www.gutenberg.org/ebooks/1342). Header dan footer Project Gutenberg dihapus. Teks berada di domain publik (public domain) di Amerika Serikat dan sebagian besar negara lain.
