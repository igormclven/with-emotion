'use client'

import styled from '@emotion/styled'
import type { ReactNode } from 'react'

const Frame = styled.div`
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  background-color: ${({ theme }) => theme.colors.inset};
`

const Header = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[2]};
  padding: ${({ theme }) => `${theme.space[3]} ${theme.space[4]}`};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  background-color: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.textMuted};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: ${({ theme }) => theme.fontSizes.xs};
`

const Dots = styled.span`
  display: inline-flex;
  gap: 0.3rem;
`

const Dot = styled.span`
  width: 0.55rem;
  height: 0.55rem;
  border-radius: ${({ theme }) => theme.radii.full};
  background-color: ${({ theme }) => theme.colors.borderStrong};
`

const Pre = styled.pre`
  margin: 0;
  padding: ${({ theme }) => theme.space[4]};
  overflow-x: auto;
  color: ${({ theme }) => theme.colors.text};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.8125rem;
  line-height: 1.7;
  tab-size: 2;
`

type CodeBlockProps = {
  code: string
  label?: string
  'aria-label'?: string
}

export function CodeBlock({
  code,
  label = 'example.tsx',
  ...rest
}: CodeBlockProps) {
  return (
    <Frame>
      <Header>
        <Dots aria-hidden="true">
          <Dot />
          <Dot />
          <Dot />
        </Dots>
        <span>{label}</span>
      </Header>
      <Pre
        tabIndex={0}
        aria-label={rest['aria-label'] ?? `${label} code sample`}
      >
        <code>{code}</code>
      </Pre>
    </Frame>
  )
}

const Inline = styled.code`
  padding: 0.1em 0.35em;
  border-radius: ${({ theme }) => theme.radii.xs};
  background-color: ${({ theme }) => theme.colors.inset};
  border: 1px solid ${({ theme }) => theme.colors.border};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.88em;
`

export function InlineCode({ children }: { children: ReactNode }) {
  return <Inline>{children}</Inline>
}
