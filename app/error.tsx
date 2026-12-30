'use client'

import styled from '@emotion/styled'
import { useEffect } from 'react'
import { RotateCcwIcon } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'

const Shell = styled.section`
  display: grid;
  place-items: center;
  min-height: 60vh;
  padding-block: clamp(3.5rem, 9vw, 7rem);
`

const Panel = styled.div`
  max-width: 36rem;
  padding: ${({ theme }) => theme.space[10]};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.xl};
  background-color: ${({ theme }) => theme.colors.surface};
  box-shadow: ${({ theme }) => theme.shadows.md};
  text-align: center;
`

const Eyebrow = styled.p`
  margin: 0 0 ${({ theme }) => theme.space[3]};
  color: ${({ theme }) => theme.colors.accent};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  letter-spacing: 0.12em;
  text-transform: uppercase;
`

const Title = styled.h1`
  margin: 0;
  color: ${({ theme }) => theme.colors.text};
  font-size: clamp(1.85rem, 4vw, 2.5rem);
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  letter-spacing: -0.03em;
  line-height: 1.1;
`

const Text = styled.p`
  margin: ${({ theme }) => theme.space[4]} 0 ${({ theme }) => theme.space[8]};
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.65;
`

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <Shell>
      <Container>
        <Panel>
          <Eyebrow>Something went wrong</Eyebrow>
          <Title>This section failed to render.</Title>
          <Text>
            An unexpected error interrupted the page. You can retry the render
            or head back to the showcase.
          </Text>
          <Button type="button" $variant="primary" onClick={reset}>
            <RotateCcwIcon aria-hidden="true" />
            Try again
          </Button>
        </Panel>
      </Container>
    </Shell>
  )
}
