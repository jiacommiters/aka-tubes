import { Chart as ChartJS, LineElement, PointElement, LinearScale, Tooltip, Legend } from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(LineElement, PointElement, LinearScale, Tooltip, Legend)

const series = (rows, key, label, color, dash, pointStyle) => ({
  label,
  data: rows.filter((r) => r[key] && !r[key].skipped).map((r) => ({ x: r.n, y: r[key].ms })),
  borderColor: color,
  backgroundColor: color,
  borderDash: dash,
  pointStyle,
  pointRadius: 5,
  tension: 0,
})

export default function ResultChart({ rows }) {
  if (!rows.length) return null
  const datasets = []
  if (rows.some((r) => r.iterative)) datasets.push(series(rows, 'iterative', 'Iteratif', '#0f766e', [], 'circle'))
  if (rows.some((r) => r.recursive)) datasets.push(series(rows, 'recursive', 'Rekursif', '#b45309', [8, 5], 'rectRot'))
  const axis = (text) => ({ title: { display: true, text } })
  return (
    <div className="card chart-wrap">
      <Line
        aria-label="Grafik waktu eksekusi terhadap n"
        role="img"
        data={{ datasets }}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          parsing: false,
          plugins: { legend: { display: true, labels: { usePointStyle: true } }, tooltip: { enabled: true } },
          scales: { x: { type: 'linear', ...axis('n') }, y: { beginAtZero: true, ...axis('Waktu (ms)') } },
        }}
      />
    </div>
  )
}
