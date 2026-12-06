import { useState } from 'react'
import { parseSizes } from './parseSizes.js'

export default function Controls({ onRun, running }) {
  const [algos, setAlgos] = useState({ iterative: true, recursive: true })
  const [sizes, setSizes] = useState('1,10,20,50,100,500,1000,2000,5000')
  const [m, setM] = useState('5')
  const [mode, setMode] = useState('worst')
  const [errors, setErrors] = useState({})

  const submit = (e) => {
    e.preventDefault()
    const errs = {}
    const parsed = parseSizes(sizes)
    if (parsed.error) errs.sizes = parsed.error
    if (!/^[1-9]\d*$/.test(m)) errs.m = 'Isi bilangan bulat positif.'
    const chosen = Object.keys(algos).filter((a) => algos[a])
    if (!chosen.length) errs.algos = 'Pilih minimal satu algoritma.'
    setErrors(errs)
    if (Object.keys(errs).length) return
    onRun({ sizes: parsed.sizes, m: Number(m), mode, algos: chosen, repeats: 5 })
  }

  return (
    <form className="card controls" onSubmit={submit} noValidate>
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
        <label htmlFor="sizes">Daftar ukuran n (pisahkan dengan koma)</label>
        <input id="sizes" value={sizes} onChange={(e) => setSizes(e.target.value)} aria-invalid={!!errors.sizes} aria-describedby="sizes-err" inputMode="numeric" />
        <p id="sizes-err" className="error" role="alert">{errors.sizes}</p>
      </div>

      <div className="field">
        <label htmlFor="m">Panjang pola m</label>
        <input id="m" value={m} onChange={(e) => setM(e.target.value)} aria-invalid={!!errors.m} aria-describedby="m-err" inputMode="numeric" />
        <p id="m-err" className="error" role="alert">{errors.m}</p>
      </div>

      <div className="field">
        <label htmlFor="mode">Mode kasus</label>
        <select id="mode" value={mode} onChange={(e) => setMode(e.target.value)}>
          <option value="best">Best case</option>
          <option value="worst">Worst case</option>
          <option value="random">Acak</option>
        </select>
      </div>

      <button type="submit" disabled={running}>{running ? 'Menjalankan...' : 'Jalankan'}</button>
    </form>
  )
}
