'use client'

import styled from '@emotion/styled'

const Shell = styled.section`
  display: grid;
  gap: ${({ theme }) => theme.space[4]};
  padding: ${({ theme }) => theme.space[6]};
  border: 1px dashed ${({ theme }) => theme.colors.borderStrong};
  border-radius: ${({ theme }) => theme.radii.lg};
  background-color: ${({ theme }) => theme.colors.surface};
`

const Row = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[3]};
  color: ${({ theme }) => theme.colors.textMuted};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: ${({ theme }) => theme.fontSizes.sm};
`

const Dot = styled.span`
  width: 0.65rem;
  height: 0.65rem;
  border-radius: ${({ theme }) => theme.radii.full};
  background-color: ${({ theme }) => theme.colors.primary};
  animation: pulse 1.1s ease-in-out infinite alternate;

  @keyframes pulse {
    from {
      opacity: 0.35;
    }
    to {
      opacity: 1;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

const Bar = styled.span`
  display: block;
  height: 0.85rem;
  border-radius: ${({ theme }) => theme.radii.full};
  background-color: ${({ theme }) => theme.colors.surfaceMuted};
`

const Bars = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.space[3]};

  ${Bar}:nth-of-type(1) {
    width: 62%;
    height: 1.35rem;
  }

  ${Bar}:nth-of-type(2) {
    width: 94%;
  }

  ${Bar}:nth-of-type(3) {
    width: 78%;
  }
`

export function StreamingSkeleton() {
  return (
    <Shell aria-busy="true" aria-label="Loading the slow server component">
      <Row role="status">
        <Dot aria-hidden="true" />
        Streaming from the server…
      </Row>
      <Bars aria-hidden="true">
        <Bar />
        <Bar />
        <Bar />
      </Bars>
    </Shell>
  )
}
