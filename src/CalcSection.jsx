// Static derivation, following course material: sigma rules (S1, R1) for iterative, substitution + characteristic equation for recursive.
const Step = ({ children }) => <li>{children}</li>

export default function CalcSection() {
  return (
    <section className="calc" aria-labelledby="calc-title">
      <h2 id="calc-title">Cara Menghitung Kompleksitas</h2>
      <h3>Arti simbol dan variabel</h3>
      <dl className="symbols">
        {[
          ['n', 'panjang teks (jumlah karakter yang dicari di dalamnya). Ini ukuran input.'],
          ['m', 'panjang pola (frasa yang dicari), m ≤ n.'],
          ['teks[x]', 'karakter ke-x pada teks, dihitung mulai dari 0.'],
          ['pola[j]', 'karakter ke-j pada pola, j = 0..m−1.'],
          ['i', 'posisi geser: indeks teks tempat pola diletakkan, i = 0..n−m.'],
          ['j', 'indeks karakter pola yang sedang dibandingkan, j = 0..m−1.'],
          ['teks[i+j] === pola[j]', 'operasi dasar: membandingkan satu karakter teks dengan satu karakter pola. Setiap evaluasi dihitung 1.'],
          ['k = n−m+1', 'banyaknya posisi geser yang mungkin (i dari 0 sampai n−m).'],
          ['C(n)', 'jumlah perbandingan karakter (operasi dasar) pada algoritma iteratif. Nilai ini muncul di kolom "perbandingan".'],
          ['T(k)', 'jumlah perbandingan karakter pada algoritma rekursif untuk k posisi geser yang tersisa.'],
          ['Σ', 'sigma, penjumlahan berulang. Σ(i=0..n−m) artinya jumlahkan untuk i = 0 sampai n−m.'],
          ['S1, R1', 'aturan penjumlahan dari materi: S1 Σ 1 = u−l+1; R1 Σ c·f(i) = c·Σ f(i).'],
          ['r, t_k', 'akar persamaan karakteristik dan bentuk umum solusinya: t_k = c₁·r^k + ...'],
          ['b, d, p(k)', 'bentuk ruas kanan b^k·p(k) pada rekurensi non-homogen; d adalah derajat polinomial p(k).'],
          ['c₁, c₂', 'konstanta yang dicari dari nilai awal (T(0), T(1)), atau batas atas dan bawah pada bukti Θ.'],
          ['n₀', 'ambang n: batas asimtotik berlaku untuk semua n ≥ n₀.'],
          ['Θ, O', 'notasi asimtotik: Θ batas ketat (atas dan bawah), O batas atas.'],
          ['best, worst', 'kasus terbaik (pencocokan gagal di karakter pertama) dan terburuk (cocok sampai karakter terakhir pola).'],
          ['MAX_RECURSIVE_N', 'batas n untuk algoritma rekursif (5000), agar tidak stack overflow.'],
        ].map(([sym, desc]) => (
          <div key={sym}>
            <dt><code>{sym}</code></dt>
            <dd>{desc}</dd>
          </div>
        ))}
      </dl>
      <p>Angka di kolom "perbandingan" pada tabel adalah nilai C(n) hasil hitungan di bawah ini.</p>

      <h3>1. Algoritma iteratif (materi: Mathematical Analysis of Iterative Algorithm)</h3>
      <ol>
        <Step>Ukuran input: <code>n</code> dan <code>m</code>.</Step>
        <Step>Operasi dasar: perbandingan <code>teks[i+j] === pola[j]</code>.</Step>
        <Step>Jumlahnya bergantung isi teks, jadi ada kasus terbaik dan terburuk.</Step>
        <Step>Nyatakan dengan sigma, lalu sederhanakan dengan aturan dasar S1 (Σ 1 = u−l+1) dan R1 (Σ c·f = c·Σ f).</Step>
      </ol>
      <p><strong>Kasus terburuk</strong> (tiap geseran cocok sampai karakter terakhir pola, mis. teks <code>AAAA…A</code>, pola <code>AAB</code>):</p>
      <pre>{`C_worst(n) = Σ(i=0..n-m) Σ(j=0..m-1) 1
           = Σ(i=0..n-m) m          (S1)
           = m · Σ(i=0..n-m) 1      (R1)
           = m · (n-m+1)            (S1)
           = nm − m² + m  ∈ Θ(n·m)`}</pre>
      <p><strong>Kasus terbaik</strong> (karakter pertama pola tidak pernah cocok, mis. pola <code>BAA</code>):</p>
      <pre>{`C_best(n) = Σ(i=0..n-m) 1 = n-m+1  ∈ Θ(n)`}</pre>

      <h3>2. Algoritma rekursif (materi: Mathematical Analysis of Recursive Algorithm)</h3>
      <p>Rekursi berjalan di posisi geser. Misalkan <code>T(k)</code> = jumlah perbandingan untuk <code>k</code> posisi geser yang tersisa. Setiap pemanggilan melakukan paling banyak <code>m</code> perbandingan lalu memanggil dirinya untuk <code>k−1</code> posisi.</p>
      <pre>{`Relasi rekurensi (kasus terburuk):
  T(k) = T(k−1) + m,   k > 0
  T(0) = 0`}</pre>
      <p><strong>Cara A, substitusi:</strong></p>
      <pre>{`T(k) = T(k−1) + m
     = T(k−2) + 2m
     = T(k−3) + 3m
     ...
     = T(k−j) + j·m      ambil j = k
     = T(0) + k·m = m·k = m(n−m+1)  ∈ Θ(n·m)`}</pre>
      <p><strong>Cara B, persamaan karakteristik</strong> (linier non-homogen: <code>t_k − t_(k−1) = m</code>, b = 1, p(k) = m berderajat d = 0):</p>
      <pre>{`(r − 1)(r − 1)^(d+1) = (r − 1)² = 0   → akar r = 1 (ganda dua)
t_k = c₁·1^k + c₂·k·1^k = c₁ + c₂·k
t_0 = 0  → c₁ = 0
t_1 = m  → c₂ = m
t_k = m·k = m(n−m+1)  ∈ Θ(n·m)`}</pre>
      <p>Kasus terbaik: <code>T(k) = T(k−1) + 1</code>, <code>T(0) = 0</code>, hasilnya <code>T(k) = k = n−m+1 ∈ Θ(n)</code>.</p>

      <h3>3. Bukti Θ dengan notasi asimtotik (contoh worst case)</h3>
      <pre>{`C(n) = m(n−m+1), anggap m tetap dan n ≥ 2m−1 → n−m+1 ≥ n/2
  batas bawah: C(n) ≥ m·n/2   → c₁ = m/2
  batas atas : C(n) ≤ m·n     → c₂ = m
  jadi (m/2)·n ≤ C(n) ≤ m·n untuk n ≥ n₀ = 2m−1, maka C(n) ∈ Θ(n·m)`}</pre>

      <h3>4. Contoh angka (n = 10, m = 3)</h3>
      <pre>{`k = n−m+1 = 8 posisi geser
worst: 8 · 3 = 24 perbandingan
best : 8 perbandingan
Coba di tabel: pilih mode worst/best, n = 10, m = 3, lalu cocokkan.`}</pre>

      <h3>5. Kesimpulan perbandingan</h3>
      <p>
        Keduanya Θ(n·m) di kasus terburuk dan Θ(n) di kasus terbaik, dengan jumlah perbandingan yang sama persis.
        Bedanya hanya overhead: rekursi menambah satu stack frame per posisi geser (kedalaman n−m+1),
        sehingga dibatasi di n = 5000 (<code>MAX_RECURSIVE_N</code>) agar tidak stack overflow.
      </p>
    </section>
  )
}
