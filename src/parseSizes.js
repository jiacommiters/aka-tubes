// Returns { sizes } or { error } (Indonesian message).
export function parseSizes(str) {
  const parts = str.split(',').map((s) => s.trim())
  if (parts.some((p) => !/^[1-9]\d*$/.test(p))) return { error: 'Isi bilangan bulat positif dipisah koma, mis. 1,10,100.' }
  return { sizes: [...new Set(parts.map(Number))].sort((a, b) => a - b) }
}
