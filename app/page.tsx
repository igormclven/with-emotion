import type { Metadata } from 'next'
import { Showcase } from '@/components/showcase/showcase'

export const metadata: Metadata = {
  title: 'Emotion in the Next.js App Router',
  description:
    'Explore the css prop, styled components, transient props, keyframes, a typed theme and streaming SSR with Emotion.',
}

export default function HomePage() {
  return <Showcase />
}
