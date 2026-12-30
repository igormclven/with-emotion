import { SlowPanel } from '@/components/streaming/slow-panel'

const STREAM_DELAY_MS = 1200

function wait(ms: number) {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, ms)
  })
}

/**
 * Async Server Component: waits before rendering so the Suspense fallback is
 * visible in the HTML stream. The styles of SlowPanel are inserted by the
 * registry when this chunk flushes.
 */
export async function SlowContent() {
  await wait(STREAM_DELAY_MS)
  const renderedAt = new Date().toISOString()

  return <SlowPanel renderedAt={renderedAt} />
}
