import type { Metadata } from 'next'
import { Suspense } from 'react'
import { SlowContent } from '@/components/streaming/slow-content'
import { StreamingPageView } from '@/components/streaming/streaming-page-view'
import { StreamingSkeleton } from '@/components/streaming/streaming-skeleton'

export const metadata: Metadata = {
  title: 'Streaming SSR',
  description:
    'A slow Server Component wrapped in Suspense whose Emotion styles are flushed into the streamed HTML chunk.',
}

export default function StreamingPage() {
  return (
    <StreamingPageView>
      <Suspense fallback={<StreamingSkeleton />}>
        <SlowContent />
      </Suspense>
    </StreamingPageView>
  )
}
