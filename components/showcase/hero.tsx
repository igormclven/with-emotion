'use client'

import styled from '@emotion/styled'
import { ArrowRightIcon, CheckIcon } from '@/components/icons'
import { Badge } from '@/components/ui/badge'
import { ButtonLink } from '@/components/ui/button'
import { CodeBlock } from '@/components/ui/code'
import { Container } from '@/components/ui/container'

const HERO_CODE = [
  "import { css, keyframes } from '@emotion/react'",
  "import styled from '@emotion/styled'",
  '',
  'const pulse = keyframes`',
  '  from { opacity: 0.6 }',
  '  to { opacity: 1 }',
  '`',
  '',
  'const Panel = styled.section`',
  '  border-radius: ${({ theme }) => theme.radii.lg};',
  '  background: ${({ theme }) => theme.colors.surface};',
  '  padding: ${({ theme }) => theme.space[6]};',
  '`',
  '',
  'export function Welcome() {',
  '  return (',
  '    <Panel',
  '      css={css`',
  '        animation: ${pulse} 2s ease-in-out infinite alternate;',
  '      `}',
  '    >',
  '      Styled on the server, hydrated on the client.',
  '    </Panel>',
  '  )',
  '}',
].join('\n')

const HeroSection = styled.section`
  position: relative;
  overflow: hidden;
  padding-block: clamp(3.5rem, 8vw, 6.5rem) clamp(3.25rem, 7vw, 6rem);
`

const Glow = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(
      48rem 30rem at 88% -10%,
      color-mix(in srgb, var(--color-primary) 22%, transparent),
      transparent 70%
    ),
    radial-gradient(
      36rem 26rem at 4% 20%,
      color-mix(in srgb, var(--color-accent) 16%, transparent),
      transparent 70%
    );
`

const HeroContainer = styled(Container)`
  position: relative;
`

const Grid = styled.div`
  display: grid;
  gap: clamp(2.5rem, 6vw, 4.5rem);
  align-items: center;

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  }
`

const Intro = styled.div`
  min-width: 0;
`

const Title = styled.h1`
  margin: ${({ theme }) => theme.space[5]} 0 0;
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.fontSizes.display};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  letter-spacing: -0.04em;
  line-height: 1.02;
  text-wrap: balance;
`

const GradientText = styled.span`
  background: linear-gradient(
    120deg,
    var(--color-primary),
    var(--color-accent)
  );
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
`

const Lead = styled.p`
  max-width: 34rem;
  margin: ${({ theme }) => theme.space[5]} 0 0;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: clamp(1.05rem, 1.6vw, 1.2rem);
  line-height: 1.65;
  text-wrap: pretty;
`

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space[3]};
  margin-top: ${({ theme }) => theme.space[8]};
`

const Checklist = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => `${theme.space[2]} ${theme.space[5]}`};
  margin: ${({ theme }) => theme.space[8]} 0 0;
  padding: 0;
  list-style: none;
`

const ChecklistItem = styled.li`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[2]};
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
`

const Check = styled.span`
  display: inline-flex;
  color: ${({ theme }) => theme.colors.primary};
`

const CodeColumn = styled.div`
  min-width: 0;
  box-shadow: ${({ theme }) => theme.shadows.lg};
  border-radius: ${({ theme }) => theme.radii.lg};
`

const FEATURES = [
  'Server-rendered styles',
  'Typed theme tokens',
  'Light & dark, zero flash',
]

export function Hero() {
  return (
    <HeroSection id="top">
      <Glow aria-hidden="true" />
      <HeroContainer>
        <Grid>
          <Intro>
            <Badge $tone="primary">Next.js 16 · React 19 · Emotion 11.14</Badge>
            <Title>
              Emotion, at <GradientText>full power.</GradientText>
            </Title>
            <Lead>
              A living reference for styling React apps with Emotion in the
              Next.js App Router: server-rendered CSS, typed design tokens, a
              theme that never flashes, and components that stay fun to write.
            </Lead>
            <Actions>
              <ButtonLink href="#foundations" $variant="primary">
                Explore the patterns
                <ArrowRightIcon aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/streaming" $variant="secondary">
                Streaming SSR demo
              </ButtonLink>
            </Actions>
            <Checklist aria-label="Highlights">
              {FEATURES.map((feature) => (
                <ChecklistItem key={feature}>
                  <Check aria-hidden="true">
                    <CheckIcon />
                  </Check>
                  {feature}
                </ChecklistItem>
              ))}
            </Checklist>
          </Intro>
          <CodeColumn>
            <CodeBlock code={HERO_CODE} label="welcome.tsx" />
          </CodeColumn>
        </Grid>
      </HeroContainer>
    </HeroSection>
  )
}
