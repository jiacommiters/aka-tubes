export function fpbIteratif(a, b, steps = []) {
  while (b !== 0) {
    const sisa = a % b
    steps.push([a, b, sisa])
    a = b
    b = sisa
  }
  return a
}

export function fpbRekursif(a, b, steps = []) {
  if (b === 0) return a
  steps.push([a, b, a % b])
  return fpbRekursif(b, a % b, steps)
}

export const kpk = (a, b, fpb) => (a / fpb) * b
