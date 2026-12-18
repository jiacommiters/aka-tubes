import { useState } from 'react'
import { parseSizes } from './parseSizes.js'

export default function Controls({ onRun, running }) {
  const [algos, setAlgos] = useState({ iterative: true, recursive: true })
  const [sizes, setSizes] = useState('5,10,20,50,100,500,1000,2000,3000,5000,10000')
  const [m, setM] = useState('5')
  const [vary, setVary] = useState('n')
  const [mList, setMList] = useState('5,10,50,100,200,500')
  const [fixedN, setFixedN] = useState('3000')
  const [newsSizes, setNewsSizes] = useState('1,10,20,50,100,500,1000,2000,3000,5000,10000,50000,91017')
  const [mode, setMode] = useState('berita')
  const [phrase, setPhrase] = useState('Corona')
  const [bookPhrase, setBookPhrase] = useState('Mr. Darcy')
  const news = mode === 'berita'
  const textMode = news || mode === 'gutenberg'
  const byM = !textMode && vary === 'm'
  const sizeList = byM ? mList : news ? newsSizes : sizes
  const setSizeList = byM ? setMList : news ? setNewsSizes : setSizes
  const query = news ? phrase : bookPhrase
  const setQuery = news ? setPhrase : setBookPhrase
  const [errors, setErrors] = useState({})

  const submit = (e) => {
    e.preventDefault()
    const errs = {}
    const parsed = parseSizes(sizeList)
    if (parsed.error) errs.sizes = parsed.error
    if (textMode && !query) errs.phrase = 'Isi frasa yang dicari.'
    const posInt = /^[1-9]\d*$/
    if (!textMode && !byM && !posInt.test(m)) errs.m = 'Isi bilangan bulat positif.'
    if (byM && !posInt.test(fixedN)) errs.fixedN = 'Isi bilangan bulat positif.'
    else if (byM && parsed.sizes?.some((x) => x > Number(fixedN))) errs.sizes = 'Setiap m harus ≤ n.'
    const chosen = Object.keys(algos).filter((a) => algos[a])
    if (!chosen.length) errs.algos = 'Pilih minimal satu algoritma.'
    setErrors(errs)
    if (Object.keys(errs).length) return
    onRun(textMode
      ? { sizes: parsed.sizes, mode, pattern: query, algos: chosen, repeats: 5 }
      : byM
        ? { sizes: parsed.sizes, vary, n: Number(fixedN), mode, algos: chosen, repeats: 5 }
        : { sizes: parsed.sizes, m: Number(m), mode, algos: chosen, repeats: 5 })
  }

  return (
    <form className="card controls" onSubmit={submit} noValidate aria-label="Parameter">
      <fieldset>
        <legend>Algoritma</legend>
        {[['iterative', 'Iteratif'], ['recursive', 'Rekursif']].map(([k, label]) => (
          <label key={k} className="check">
            <input type="checkbox" checked={algos[k]} onChange={(e) => setAlgos({ ...algos, [k]: e.target.checked })} />
            {label}
          </label>
        ))}
        {errors.algos && <p className="error" role="alert">{errors.algos}</p>}
      </fieldset>

      <div className="field">
        <label htmlFor="sizes">Daftar ukuran {byM ? 'm' : news ? 'n, jumlah judul' : 'n'} (pisahkan dengan koma)</label>
        <input id="sizes" value={sizeList} onChange={(e) => setSizeList(e.target.value)} aria-invalid={!!errors.sizes} aria-describedby="sizes-err" inputMode="numeric" />
        <p id="sizes-err" className="error" role="alert">{errors.sizes}</p>
      </div>

      {textMode ? (
        <div className="field">
          <label htmlFor="phrase">Frasa yang dicari (m = panjang frasa)</label>
          <input id="phrase" value={query} onChange={(e) => setQuery(e.target.value)} aria-invalid={!!errors.phrase} aria-describedby="phrase-err" />
          <p id="phrase-err" className="error" role="alert">{errors.phrase}</p>
        </div>
      ) : byM ? (
        <div className="field">
          <label htmlFor="fixed-n">Panjang teks n (tetap)</label>
          <input id="fixed-n" value={fixedN} onChange={(e) => setFixedN(e.target.value)} aria-invalid={!!errors.fixedN} aria-describedby="fixed-n-err" inputMode="numeric" />
          <p id="fixed-n-err" className="error" role="alert">{errors.fixedN}</p>
        </div>
      ) : (
        <div className="field">
          <label htmlFor="m">Panjang pola m</label>
          <input id="m" value={m} onChange={(e) => setM(e.target.value)} aria-invalid={!!errors.m} aria-describedby="m-err" inputMode="numeric" />
          <p id="m-err" className="error" role="alert">{errors.m}</p>
        </div>
      )}

      <div className="field">
        <label htmlFor="mode">Mode kasus</label>
        <select id="mode" value={mode} onChange={(e) => { setMode(e.target.value); setErrors({}) }}>
          <option value="berita">Judul berita (CSV)</option>
          <option value="best">Best case</option>
          <option value="worst">Worst case</option>
          <option value="random">Acak</option>
          <option value="gutenberg">Gutenberg</option>
        </select>
      </div>

      {!textMode && (
        <div className="field">
          <label htmlFor="vary">Variabel yang diubah</label>
          <select id="vary" value={vary} onChange={(e) => { setVary(e.target.value); setErrors({}) }}>
            <option value="n">Panjang teks (n)</option>
            <option value="m">Panjang pola (m)</option>
          </select>
        </div>
      )}

      <button type="submit" disabled={running}>{running ? 'Menjalankan...' : 'Jalankan'}</button>
    </form>
  )
}
