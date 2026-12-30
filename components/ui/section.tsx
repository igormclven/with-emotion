'use client'

import styled from '@emotion/styled'
import type { ReactNode } from 'react'
import { Container } from './container'

const SectionShell = styled.section`
  padding-block: clamp(3.25rem, 7vw, 5.5rem);
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  scroll-margin-top: 5.5rem;
`

const Header = styled.div`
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

const Title = styled.h2`
  margin: 0;
  color: ${({ theme }) => theme.colors.text};
  font-size: clamp(1.85rem, 4vw, 2.65rem);
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  letter-spacing: -0.03em;
  line-height: 1.1;
  text-wrap: balance;
`

const Lead = styled.p`
  margin: ${({ theme }) => theme.space[4]} 0 0;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSizes.lg};
  line-height: 1.65;
  text-wrap: pretty;
`

type SectionProps = {
  id: string
  eyebrow: string
  title: string
  lead: ReactNode
  children: ReactNode
}

export function Section({ id, eyebrow, title, lead, children }: SectionProps) {
  return (
    <SectionShell id={id} aria-labelledby={`${id}-title`}>
      <Container>
        <Header>
          <Eyebrow>{eyebrow}</Eyebrow>
          <Title id={`${id}-title`}>{title}</Title>
          <Lead>{lead}</Lead>
        </Header>
        {children}
      </Container>
    </SectionShell>
  )
}
