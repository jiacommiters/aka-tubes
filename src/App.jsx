import { useEffect, useRef, useState } from 'react'
import { normalize } from './algo.js'
import Controls from './Controls.jsx'
import ResultTable from './ResultTable.jsx'
import ResultChart from './ResultChart.jsx'
import CalcSection from './CalcSection.jsx'
import Kpk from './Kpk.jsx'

export default function App() {
  const [rows, setRows] = useState([])
  const [running, setRunning] = useState(false)
  const [error, setError] = useState('')
  const worker = useRef(null)
  const data = useRef({})

  useEffect(() => () => worker.current?.terminate(), [])

  const onRun = async (opts) => {
    worker.current?.terminate()
    setError('')
    setRows([])
    setRunning(true)
    if (opts.mode === 'berita' || opts.mode === 'gutenberg') {
      const news = opts.mode === 'berita'
      try {
        if (data.current[opts.mode] == null) {
          const res = await fetch(news ? '/titles.txt' : '/book.txt')
          if (!res.ok) throw new Error()
          const body = await res.text()
          data.current[opts.mode] = news ? body.split('\n').map(normalize) : normalize(body)
        }
      } catch {
        setError(news ? 'Gagal memuat judul berita.' : 'Gagal memuat teks buku.')
        setRunning(false)
        return
      }
      opts = { ...opts, pattern: normalize(opts.pattern), [news ? 'titles' : 'text']: data.current[opts.mode] }
    }
    const w = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' })
    worker.current = w
    w.onmessage = (e) => {
      if (e.data.error) { setError(e.data.error); setRows([]) }
      else setRows(e.data)
      setRunning(false)
    }
    w.onerror = () => { setError('Worker gagal dijalankan.'); setRows([]); setRunning(false) }
    w.postMessage(opts)
  }

  return (
    <main>
      <header>
        <h1>Pencocokan String Naif: Iteratif vs Rekursif</h1>
        <p className="lead">Bandingkan waktu eksekusi dan jumlah perbandingan karakter untuk berbagai ukuran input n.</p>
        <ul className="team" aria-label="Anggota kelompok">
          <li>Muhammad Dzia Ilhaqi <span>103012500263</span></li>
          <li>Ahmad Syadali Bima Birawa <span>103012500144</span></li>
        </ul>
        <p className="meta">IF-49-07 · Kode dosen: LDS · Analisis Kompleksitas Algoritma</p>
      </header>
      <Controls onRun={onRun} running={running} />
      <div aria-live="polite">
        {running && <p className="status">Sedang menjalankan pengukuran...</p>}
        {error && <p className="error" role="alert">{error}</p>}
      </div>
      <ResultTable rows={rows} />
      <div className="side">
        <ResultChart rows={rows} />
        <Kpk />
      </div>
      <CalcSection />
    </main>
  )
}
