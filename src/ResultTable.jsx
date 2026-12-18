const cell = (r) => {
  if (!r) return null
  if (r.skipped) return <td colSpan={2} className="skip">dibatasi (stack)</td>
  return <><td>{r.ms.toFixed(3)}</td><td>{r.comparisons}</td></>
}

export default function ResultTable({ rows }) {
  if (!rows.length) return null
  const has = (k) => rows.some((r) => r[k])
  const x = rows[0].m ? 'm' : 'n'
  return (
    <div className="card table-wrap">
      <table>
        <caption>Hasil pengukuran{x === 'm' && ` (n = ${rows[0].n})`}</caption>
        <thead>
          <tr>
            <th scope="col">{x === 'n' ? `n (${rows[0].unit ?? 'karakter'})` : x}</th>
            {has('iterative') && <><th scope="col">Iteratif (ms)</th><th scope="col">Iteratif (perbandingan)</th></>}
            {has('recursive') && <><th scope="col">Rekursif (ms)</th><th scope="col">Rekursif (perbandingan)</th></>}
            <th scope="col">Kecocokan</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[x]}>
              <th scope="row">{r[x]}</th>
              {has('iterative') && cell(r.iterative)}
              {has('recursive') && cell(r.recursive)}
              <td>{(r.iterative?.matches ?? r.recursive?.matches) ?? '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
