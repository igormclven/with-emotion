'use client'

import styled from '@emotion/styled'
import { Badge } from '@/components/ui/badge'

const Panel = styled.article`
  display: grid;
  gap: ${({ theme }) => theme.space[4]};
  padding: ${({ theme }) => theme.space[8]};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.xl};
  background:
    radial-gradient(
      120% 130% at 100% 0%,
      color-mix(in srgb, var(--color-primary) 14%, transparent),
      transparent 58%
    ),
    ${({ theme }) => theme.colors.surface};
  box-shadow: ${({ theme }) => theme.shadows.md};
`

const Title = styled.h2`
  margin: 0;
  color: ${({ theme }) => theme.colors.text};
  font-size: clamp(1.45rem, 3vw, 1.9rem);
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  letter-spacing: -0.02em;
  line-height: 1.15;
`

const Body = styled.p`
  max-width: 40rem;
  margin: 0;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.65;
`

const Meta = styled.dl`
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr);
  gap: ${({ theme }) => `${theme.space[2]} ${theme.space[5]}`};
  margin: ${({ theme }) => theme.space[2]} 0 0;
  padding-top: ${({ theme }) => theme.space[5]};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: ${({ theme }) => theme.fontSizes.xs};
`

const Term = styled.dt`
  color: ${({ theme }) => theme.colors.textMuted};
`

const Value = styled.dd`
  margin: 0;
  color: ${({ theme }) => theme.colors.text};
  overflow-wrap: anywhere;
`

export function SlowPanel({ renderedAt }: { renderedAt: string }) {
  return (
    <Panel data-testid="streamed-panel">
      <Badge $tone="primary">Streamed chunk</Badge>
      <Title>Rendered on the server, styled in the stream.</Title>
      <Body>
        This component waited before rendering. Its styles were generated while
        React rendered it on the server and were flushed by the registry right
        before this markup arrived. No duplicate style tag, no client-side
        recomputation.
      </Body>
      <Meta>
        <Term>rendered at</Term>
        <Value>{renderedAt}</Value>
        <Term>registry</Term>
        <Value>useServerInsertedHTML incremental flush</Value>
      </Meta>
    </Panel>
  )
}
