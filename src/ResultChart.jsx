import { Chart as ChartJS, LineElement, PointElement, LinearScale, Tooltip, Legend } from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(LineElement, PointElement, LinearScale, Tooltip, Legend)
ChartJS.defaults.font.family = "'DM Mono', ui-monospace, Consolas, monospace"
ChartJS.defaults.color = '#263b35'
ChartJS.defaults.borderColor = '#d3d8cc'

const series = (rows, x, key, label, color, dash, pointStyle) => ({
  label,
  data: rows.filter((r) => r[key] && !r[key].skipped).map((r) => ({ x: r[x], y: r[key].ms })),
  borderColor: color,
  backgroundColor: color,
  borderDash: dash,
  borderWidth: 2,
  pointStyle,
  pointRadius: 5,
  tension: 0,
})

export default function ResultChart({ rows }) {
  if (!rows.length) return null
  const datasets = []
  const x = rows[0].m ? 'm' : 'n'
  if (rows.some((r) => r.iterative)) datasets.push(series(rows, x, 'iterative', 'Iteratif', '#263b35', [], 'rect'))
  if (rows.some((r) => r.recursive)) datasets.push(series(rows, x, 'recursive', 'Rekursif', '#4a6b55', [8, 5], 'triangle'))
  const axis = (text) => ({ title: { display: true, text } })
  return (
    <section className="card" aria-label="Grafik">
      <h2>Grafik waktu eksekusi</h2>
      <div className="chart-wrap">
      <Line
        aria-label={`Grafik waktu eksekusi terhadap ${x}`}
        role="img"
        data={{ datasets }}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          parsing: false,
          plugins: { legend: { display: true, labels: { usePointStyle: true } }, tooltip: { enabled: true } },
          scales: { x: { type: 'linear', ...axis(x === 'n' ? `n (${rows[0].unit ?? 'karakter'})` : x) }, y: { beginAtZero: true, ...axis('Waktu (ms)') } },
        }}
      />
      </div>
    </section>
  )
}
