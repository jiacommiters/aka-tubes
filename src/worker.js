import { runBench } from './bench.js'

self.onmessage = (e) => {
  try {
    self.postMessage(runBench(e.data))
  } catch (err) {
    self.postMessage({ error: err.message })
  }
}
