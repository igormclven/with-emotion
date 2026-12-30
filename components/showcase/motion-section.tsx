'use client'

import { css, useTheme } from '@emotion/react'
import styled from '@emotion/styled'
import { bounce } from './keyframes'
import { Card } from '@/components/ui/card'
import { CodeBlock } from '@/components/ui/code'
import { Section } from '@/components/ui/section'

const MOTION_CODE = [
  "import { keyframes } from '@emotion/react'",
  "import styled from '@emotion/styled'",
  '',
  'const bounce = keyframes`',
  '  from { transform: scale(1.01) }',
  '  to   { transform: scale(0.99) }',
  '`',
  '',
  'const Bouncer = styled.div`',
  '  animation: ${bounce} 0.25s infinite ease-in-out alternate;',
  '',
  '  @media (prefers-reduced-motion: reduce) {',
  '    animation: none;',
  '  }',
  '`',
].join('\n')

const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${({ theme }) => theme.space[6]};
  align-items: start;

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }
`

const Stage = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.space[5]};
  padding: ${({ theme }) => theme.space[8]};
  border-radius: ${({ theme }) => theme.radii.lg};
  background-color: ${({ theme }) => theme.colors.surfaceMuted};
  background-image: radial-gradient(
    var(--color-border-strong) 1px,
    transparent 1px
  );
  background-size: 14px 14px;
`

const Bouncer = styled(Card)`
  display: grid;
  place-items: center;
  min-height: 6rem;
  border-color: ${({ theme }) => theme.colors.primary};
  background-color: ${({ theme }) => theme.colors.primarySoft};
  color: ${({ theme }) => theme.colors.primary};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  animation: ${bounce} 0.25s infinite ease-in-out alternate;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

const SafeBouncer = styled(Bouncer)`
  border-color: ${({ theme }) => theme.colors.accent};
  background-color: ${({ theme }) => theme.colors.accentSoft};
  color: ${({ theme }) => theme.colors.accent};
  animation: none;

  &:hover {
    animation: ${bounce} 0.25s infinite ease-in-out alternate;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;

    &:hover {
      animation: none;
    }
  }
`

const Caption = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  line-height: 1.6;
`

const Note = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  line-height: 1.6;
`

export function MotionSection() {
  const theme = useTheme()

  return (
    <Section
      id="motion"
      eyebrow="05 · Keyframes & motion"
      title="Animation as a value, not a stylesheet."
      lead="keyframes returns an object you interpolate into any style. The original bounce animation is back, paired with a variant that only moves while hovered and stops entirely when the visitor asks for reduced motion."
    >
      <Layout>
        <Stage>
          <Bouncer data-testid="bounce-always">Let&apos;s bounce.</Bouncer>
          <SafeBouncer data-testid="bounce-hover">Hover to bounce.</SafeBouncer>
          <Caption
            css={css`
              color: ${theme.colors.textMuted};
            `}
          >
            The first card animates on its own. The second stays still until
            hover and disables the animation under{' '}
            <code>prefers-reduced-motion: reduce</code>.
          </Caption>
        </Stage>
        <div>
          <CodeBlock
            code={MOTION_CODE}
            label="motion.tsx"
            aria-label="keyframes example"
          />
          <Note
            css={css`
              margin-top: ${theme.space[4]};
            `}
          >
            The global stylesheet also caps every animation and transition to
            0.01ms when reduced motion is requested, so third-party components
            cannot slip through.
          </Note>
        </div>
      </Layout>
    </Section>
  )
}
