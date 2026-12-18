export function normalize(teks) {
  let hasil = teks.replace(/[‘’]/g, "'")
  hasil = hasil.replace(/[“”]/g, '"')
  hasil = hasil.replace(/\s+/g, ' ')
  return hasil
}

export function iterative(text, pattern) {
  const hasil = { matches: [], comparisons: 0 }
  if (pattern.length === 0) {
    return hasil
  }
  for (let i = 0; i <= text.length - pattern.length; i++) {
    cekPosisi(text, pattern, i, hasil)
  }
  return hasil
}

export function recursive(text, pattern, i = 0, hasil = { matches: [], comparisons: 0 }) {
  if (pattern.length === 0 || i > text.length - pattern.length) {
    return hasil
  }
  cekPosisi(text, pattern, i, hasil)
  return recursive(text, pattern, i + 1, hasil)
}

function cekPosisi(text, pattern, i, hasil) {
  let j = 0
  let cocok = true
  while (j < pattern.length && cocok === true) {
    hasil.comparisons++
    if (text[i + j] === pattern[j]) {
      j++
    } else {
      cocok = false
    }
  }
  if (cocok === true) {
    hasil.matches.push(i)
  }
}

export function cariDiJudul(titles, pattern, cari) {
  const hasil = { matches: [], comparisons: 0 }
  for (let k = 0; k < titles.length; k++) {
    const hasilJudul = cari(titles[k], pattern)
    hasil.comparisons += hasilJudul.comparisons
    for (const posisi of hasilJudul.matches) {
      hasil.matches.push([k, posisi])
    }
  }
  return hasil
}

export function genCase(n, m, mode) {
  if (mode === 'worst') {
    return { text: 'A'.repeat(n), pattern: 'A'.repeat(m - 1) + 'B' }
  }
  if (mode === 'best') {
    return { text: 'A'.repeat(n), pattern: 'B' + 'A'.repeat(m - 1) }
  }
  return { text: hurufAcak(n), pattern: hurufAcak(m) }
}

function hurufAcak(panjang) {
  let teks = ''
  for (let i = 0; i < panjang; i++) {
    if (Math.random() < 0.5) {
      teks += 'A'
    } else {
      teks += 'B'
    }
  }
  return teks
}
