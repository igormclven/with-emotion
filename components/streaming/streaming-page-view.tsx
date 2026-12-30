'use client'

import styled from '@emotion/styled'
import type { ReactNode } from 'react'
import { Container } from '@/components/ui/container'

const Shell = styled.section`
  padding-block: clamp(3.25rem, 7vw, 5.5rem);
`

const Intro = styled.div`
  max-width: 46rem;
  margin-bottom: clamp(2rem, 4vw, 3rem);
`

const Eyebrow = styled.p`
  margin: 0 0 ${({ theme }) => theme.space[3]};
  color: ${({ theme }) => theme.colors.primary};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  letter-spacing: 0.12em;
  text-transform: uppercase;
`

const Title = styled.h1`
  margin: 0;
  color: ${({ theme }) => theme.colors.text};
  font-size: clamp(2rem, 4.5vw, 2.85rem);
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  letter-spacing: -0.03em;
  line-height: 1.08;
  text-wrap: balance;
`

const Lead = styled.p`
  margin: ${({ theme }) => theme.space[4]} 0 0;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSizes.lg};
  line-height: 1.65;
  text-wrap: pretty;
`

export function StreamingPageView({ children }: { children: ReactNode }) {
  return (
    <Shell aria-labelledby="streaming-title">
      <Container>
        <Intro>
          <Eyebrow>04 · Streaming SSR</Eyebrow>
          <Title id="streaming-title">Styles that arrive with the chunk.</Title>
          <Lead>
            The page shell renders immediately. A slow async Server Component
            below is wrapped in Suspense: its Emotion rules are collected by the
            registry and flushed into the same streamed HTML chunk, with no
            duplicate style tags and no client-side flash.
          </Lead>
        </Intro>
        {children}
      </Container>
    </Shell>
  )
}
