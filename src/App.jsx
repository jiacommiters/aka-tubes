import { useEffect, useRef, useState } from 'react'
import Controls from './Controls.jsx'
import ResultTable from './ResultTable.jsx'
import ResultChart from './ResultChart.jsx'

export default function App() {
  const [rows, setRows] = useState([])
  const [running, setRunning] = useState(false)
  const [error, setError] = useState('')
  const worker = useRef(null)

  useEffect(() => () => worker.current?.terminate(), [])

  const onRun = (opts) => {
    worker.current?.terminate()
    const w = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' })
    worker.current = w
    setRunning(true)
    setError('')
    w.onmessage = (e) => {
      if (e.data.error) setError(e.data.error)
      else setRows(e.data)
      setRunning(false)
    }
    w.onerror = () => { setError('Worker gagal dijalankan.'); setRunning(false) }
    w.postMessage(opts)
  }

  return (
    <main>
      <h1>Pencocokan String Naif: Iteratif vs Rekursif</h1>
      <p className="lead">Bandingkan waktu eksekusi dan jumlah perbandingan karakter untuk berbagai ukuran teks n.</p>
      <Controls onRun={onRun} running={running} />
      <div aria-live="polite">
        {running && <p className="status">Sedang menjalankan pengukuran...</p>}
        {error && <p className="error" role="alert">{error}</p>}
      </div>
      <ResultTable rows={rows} />
      <ResultChart rows={rows} />
    </main>
  )
}
