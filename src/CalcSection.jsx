const Step = ({ children }) => <li>{children}</li>

export default function CalcSection() {
  return (
    <section className="calc" aria-labelledby="calc-title">
      <h2 id="calc-title">Cara Menghitung Kompleksitas</h2>
      <h3>Arti simbol dan variabel</h3>
      <dl className="symbols">
        {[
          ['n', 'ukuran input. Mode judul berita: jumlah judul yang diperiksa. Mode lain: panjang teks (jumlah karakter).'],
          ['m', 'panjang pola, yaitu jumlah karakter frasa yang diketik. Corona: m = 6.'],
          ['L_k, c_k', 'panjang judul ke-k, dan jumlah perbandingan pada judul itu.'],
          ['teks[x]', 'karakter ke-x pada teks, dihitung mulai dari 0.'],
          ['pola[j]', 'karakter ke-j pada pola, j = 0..m−1.'],
          ['i', 'posisi geser: indeks teks tempat pola diletakkan, i = 0..n−m.'],
          ['j', 'indeks karakter pola yang sedang dibandingkan, j = 0..m−1.'],
          ['teks[i+j] === pola[j]', 'operasi dasar: membandingkan satu karakter teks dengan satu karakter pola. Setiap evaluasi dihitung 1.'],
          ['k = n−m+1', 'banyaknya posisi geser yang mungkin (i dari 0 sampai n−m).'],
          ['C(n)', 'jumlah seluruh perbandingan karakter (operasi dasar). Nilai ini muncul di kolom "perbandingan".'],
          ['T(k)', 'jumlah perbandingan algoritma rekursif untuk k posisi geser yang belum diperiksa.'],
          ['Σ', 'sigma, penjumlahan berulang. Σ(i=0..n−m) artinya jumlahkan untuk i = 0 sampai n−m.'],
          ['S1, R1', 'aturan penjumlahan dari materi: S1 Σ 1 = u−l+1; R1 Σ c·f(i) = c·Σ f(i).'],
          ['Θ, O', 'notasi asimtotik: Θ batas ketat (atas dan bawah), O batas atas.'],
          ['best, worst', 'kasus terbaik (pencocokan gagal di karakter pertama) dan terburuk (cocok sampai karakter terakhir pola).'],
        ].map(([sym, desc]) => (
          <div key={sym}>
            <dt><code>{sym}</code></dt>
            <dd>{desc}</dd>
          </div>
        ))}
      </dl>
      <p>
        Angka di kolom "perbandingan" adalah C(n). Contoh di bawah memakai data judul berita dengan frasa <code>Corona</code> (m = 6).
      </p>

      <h3>1. Operasi dasar dan ukuran input</h3>
      <ol>
        <Step>Ukuran input: <code>n</code>, jumlah judul. Panjang pola <code>m</code> dan panjang judul <code>L_k</code> ikut menentukan.</Step>
        <Step>Operasi dasar: perbandingan <code>teks[i+j] === pola[j]</code>.</Step>
        <Step>Jumlahnya bergantung isi judul, jadi ada kasus terbaik dan terburuk.</Step>
        <Step>Satu judul punya <code>L_k − m + 1</code> posisi geser. Judul yang lebih pendek dari pola tidak dibandingkan.</Step>
      </ol>

      <h3>2. Contoh hitung: 10 judul pertama</h3>
      <pre>{`judul  L_k  posisi geser (L_k−5)  perbandingan c_k
  1    30          25                  25
  2    33          28                  28
  3    63          58                  58
  4    53          48                  53   berisi "Corona" (+5)
  5    52          47                  47
  6    54          49                  49
  7    67          62                  63   ada satu "C" (+1)
  8    68          63                  64   ada satu "C" (+1)
  9    54          49                  49
 10    52          47                  47
total             476                 483

terbaik  : 476             (huruf pertama selalu beda)
terburuk : 6 × 476 = 2856  (selalu cocok sampai akhir pola)
program  : C(10) = 483`}</pre>

      <h3>3. Algoritma iteratif (loop atas judul)</h3>
      <p>Disederhanakan dengan aturan S1 (Σ 1 = u−l+1) dan R1 (Σ c·f = c·Σ f).</p>
      <pre>{`satu judul, terburuk:
  c_k = Σ(i=0..L_k−m) Σ(j=0..m−1) 1
      = Σ(i=0..L_k−m) m            (S1)
      = m · (L_k−m+1)              (R1, S1)

n judul:
  C_worst(n) = Σ(k=1..n) m · max(0, L_k−m+1)
  C_best(n)  = Σ(k=1..n)     max(0, L_k−m+1)`}</pre>

      <h3>4. Algoritma rekursif (satu posisi tiap pemanggilan)</h3>
      <p>Tiap pemanggilan memeriksa satu posisi geser, lalu memanggil dirinya untuk posisi berikutnya sampai posisi terakhir. Daftar judulnya tetap diulang dengan loop, dan rekursinya berjalan di dalam satu judul.</p>
      <pre>{`terburuk: T(k) = T(k−1) + m,  T(0) = 0
terbaik : T(k) = T(k−1) + 1,  T(0) = 0

substitusi, terburuk:
  T(k) = T(k−1) + m
       = T(k−2) + 2m
       = ...
       = T(k−i) + i·m
  berhenti saat i = k:  T(k) = T(0) + k·m = m·k

satu judul punya k = L_k−m+1 posisi, jadi c_k = m·(L_k−m+1)
n judul: C(n) = c_1 + c_2 + ... + c_n`}</pre>
      <p>Jumlah perbandingannya sama persis dengan versi iteratif.</p>

      <h3>5. Kelas kompleksitas</h3>
      <pre>{`judul terpanjang 107 karakter, jadi c_k ≤ 6 · (107−5) = 612

batas atas:
  C(n) = c_1 + ... + c_n ≤ 612·n  →  C(n) ∈ O(n)

batas bawah:
  hanya 6 dari 91.017 judul yang lebih pendek dari "Corona",
  judul lain butuh minimal 1 perbandingan  →  C(n) ∈ Ω(n)

jadi C(n) ∈ Θ(n)
jika L dan m ikut jadi variabel: Θ(n·L·m) terburuk, Θ(n·L) terbaik`}</pre>

      <h3>6. Waktu eksekusi</h3>
      <p>
        <code>T ≈ c_op × C(n)</code>, dengan <code>c_op</code> waktu satu perbandingan (T di sini waktu). Bagi kolom "(ms)" dengan
        kolom "perbandingan" untuk mendapat <code>c_op</code>. Nilainya berbeda di tiap komputer, sedangkan C(n) tetap sama.
      </p>

      <h3>7. Kesimpulan perbandingan</h3>
      <p>
        Jumlah perbandingan iteratif dan rekursif sama. Bedanya di stack dan waktu. Rekursi memakai satu pemanggilan
        fungsi tiap posisi geser, jadi stack sedalam jumlah posisi satu judul (paling banyak 102 untuk Corona). Di data
        judul berita waktunya sekitar dua kali iteratif karena biaya pemanggilan itu (±25 ms iteratif dan ±48 ms
        rekursif untuk 91.017 judul dan frasa Corona, tergantung komputer). Iteratif tidak menambah stack. Keduanya
        bisa memproses seluruh 91.017 judul.
      </p>

      <h3>Tambahan: mode Gutenberg dan sintetis (n = jumlah karakter)</h3>
      <p>Di mode ini teksnya satu string panjang, sehingga rekursi menelusuri semua k = n−m+1 posisi geser dalam satu rantai pemanggilan.</p>
      <pre>{`terburuk : C(n) = m·(n−m+1)  ∈ Θ(n·m)     contoh: teks AAAA…A, pola AAB
terbaik  : C(n) = n−m+1      ∈ Θ(n)       contoh: pola BAA
rekursif : T(k) = T(k−1) + m,  T(0) = 0  →  T(k) = m·k  (terburuk)
contoh n = 10, m = 3 : terburuk 24, terbaik 8`}</pre>
      <p>Stack sedalam k, jadi teks yang lebih panjang dari sekitar 6.000 karakter membuat rekursi stack overflow di Chrome dan Edge. Barisnya tampil sebagai "dibatasi (stack)" dan iteratif tetap berjalan.</p>
    </section>
  )
}
