import { useState } from 'react'
import { fpbIteratif, fpbRekursif, kpk } from './kpk.js'

const valid = (s) => /^\d+$/.test(s) && +s >= 1 && +s <= 10000000

export default function Kpk() {
  const [a, setA] = useState('48')
  const [b, setB] = useState('18')
  const ok = valid(a) && valid(b)
  const hasil = ok
    ? [['FPB iteratif', fpbIteratif], ['FPB rekursif', fpbRekursif]].map(([judul, cari]) => {
        const steps = []
        const fpb = cari(+a, +b, steps)
        return { judul, steps, fpb, kpk: kpk(+a, +b, fpb) }
      })
    : []
  return (
    <section className="card" aria-labelledby="kpk-title">
      <h2 id="kpk-title">KPK lewat FPB</h2>
      <div className="kpk-inputs">
        <div>
          <label htmlFor="kpk-a">Angka a</label>
          <input id="kpk-a" inputMode="numeric" value={a} onChange={(e) => setA(e.target.value)} aria-invalid={!valid(a)} />
        </div>
        <div>
          <label htmlFor="kpk-b">Angka b</label>
          <input id="kpk-b" inputMode="numeric" value={b} onChange={(e) => setB(e.target.value)} aria-invalid={!valid(b)} />
        </div>
      </div>
      {!ok && <p className="error" role="alert">Isi bilangan bulat 1 sampai 10.000.000.</p>}
      <div className="kpk-inputs">
        {hasil.map((h) => (
          <div key={h.judul}>
            <h3>{h.judul}</h3>
            <ol>
              {h.steps.map(([x, y, sisa]) => (
                <li key={`${x}-${y}`}><code>{x} mod {y} = {sisa}</code></li>
              ))}
            </ol>
            <p>FPB = <strong>{h.fpb}</strong></p>
            <p>KPK = {a} × {b} ÷ {h.fpb} = <strong>{h.kpk}</strong></p>
          </div>
        ))}
      </div>
    </section>
  )
}
