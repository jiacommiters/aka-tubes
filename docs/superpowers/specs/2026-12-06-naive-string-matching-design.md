# Naive String Matching: Iterative vs Recursive (Tubes AKA, kelas IF-49-07, dosen LDS)

Tanggal: 2026-12-06. Anggota: Muhammad Dzia Ilhaqi (103012500263), Ahmad Syadali Bima Birawa (103012500144).

## Intent dan alasan

Tugas besar Analisis Kompleksitas Algoritma meminta perbandingan efisiensi algoritma iteratif vs rekursif untuk satu topik. Topik kelompok: Naive String Matching, O(n·m), studi kasus mendeteksi frasa pada teks karya sastra Project Gutenberg.

Penilaian (urutan bobot): hitung manual > UI website > poster (poster menggantikan laporan). Website harus mendukung hitung manual, bukan hanya menampilkan grafik waktu.

## Goals

- Website dengan 5 fitur wajib: antarmuka utama; pilihan iteratif/rekursif; input size dari user; tabel perbandingan running time; grafik running time.
- Menampilkan jumlah perbandingan karakter (operasi dasar) di tabel, supaya bisa dicocokkan dengan rumus manual: worst case (n-m+1)·m, best case n-m+1.
- Dua mode input: (a) terkontrol: teks sintetis panjang n, pola panjang m, pilihan best / worst / acak; (b) Gutenberg: potongan buku asli sepanjang n, frasa diketik user.
- Dapat di-deploy ke Vercel agar dosen bisa membuka lewat link.

## Non-goals

- Tidak ada backend, akun, atau database.
- Tidak ada algoritma lain (KMP, Boyer-Moore, dll).
- Poster dan perhitungan manual ditulis belakangan, di luar cakupan dokumen ini.
- Dataset Kaggle judul berita tidak dipakai (hanya cadangan).

## Anti-goals

- Grafik yang tidak bisa dijelaskan kelompok saat presentasi.
- Versi rekursif yang crash atau membekukan browser.
- Angka yang tidak cocok dengan rumus manual karena pengukuran tidak konsisten.

## Constraints

- Batas stack browser: versi rekursif dibatasi (kira-kira n sampai 5.000-8.000; batas pastinya diukur saat implementasi).
- Waktu eksekusi di browser berisik untuk n kecil: ukur dengan `performance.now()`, ulangi beberapa kali, ambil rata-rata atau median.
- Teks Gutenberg adalah domain publik; disertakan sebagai file statis di `public/`.

## Approaches (versi rekursif)

1. Rekursi murni per posisi geser, n dibatasi. Rekurensi T(n) = T(n-1) + m. Hasil Theta(n·m), sama dengan iteratif. Hitung manual mengikuti materi substitusi. Grafik tidak mencapai n = 10.000.
2. Rekursi divide-and-conquer (belah teks, tangani bagian tengah). Kedalaman log n sehingga n bisa besar, tetapi rekurensi menjadi T(n) = 2T(n/2) + O(m), menyimpang dari naive murni dan hitung manualnya berbeda.
3. Rekursi murni dengan trampolin. Rumit, tidak ada gunanya untuk tugas ini.

Dipilih: opsi 1. Ini keputusan saya (Claude), diserahkan oleh pengguna dengan kalimat "pilihan mu". Alasan: hitung manual paling sederhana dan sesuai materi, dan batas n bisa dijelaskan sebagai bagian analisis (overhead stack rekursi).

## Keputusan teknis (dari saya, belum pernah disetujui kelompok)

- Stack: Vite + React + Chart.js (`react-chartjs-2`). Tidak ada Next.js karena tidak ada backend.
- Algoritma berjalan di Web Worker agar UI tidak membeku. Worker mengembalikan waktu dan jumlah perbandingan.
- Kedua algoritma menghitung perbandingan karakter dengan cara yang sama (satu hitungan per `teks[i+j] === pola[j]`), supaya hasil iteratif dan rekursif bisa dibandingkan langsung.
- Satu self-check berbasis assert: pada teks/pola kecil, jumlah perbandingan worst dan best case sama dengan rumus, dan hasil iteratif sama dengan rekursif.

## Diserahkan ke pelaksana

- Tata visual (palet, tipografi, tata letak), lewat skill ui-ux-pro-max; berlaku akses keyboard dan kontras.
- Daftar ukuran n yang diuji (contoh soal: 1, 10, 20, ..., 10000 untuk iteratif; dipotong di batas rekursi untuk rekursif).
- Buku Gutenberg yang disertakan (bahasa Inggris, domain publik, ukuran moderat).
- Cara menandai di tabel dan grafik bahwa rekursif berhenti di batas n.
