'use client'

import { css, useTheme } from '@emotion/react'
import styled from '@emotion/styled'
import { Card } from '@/components/ui/card'
import { CodeBlock } from '@/components/ui/code'
import { Section } from '@/components/ui/section'

const FOUNDATIONS_CODE = [
  "import { css, useTheme } from '@emotion/react'",
  "import { Card } from '@/components/ui/card'",
  '',
  'const theme = useTheme()',
  '',
  '// 1. Object styles',
  '<Card css={{',
  '  background: theme.colors.primarySoft,',
  '  borderColor: theme.colors.primary,',
  '}} />',
  '',
  '// 2. Template styles',
  '<Card',
  '  css={css`',
  '    background: ${theme.colors.surface};',
  '    &:hover { border-color: ${theme.colors.primary}; }',
  '  `}',
  '/>',
  '',
  '// 3. Compose with arrays',
  '<Card css={[baseStyles, accentStyles]} />',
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

const Stack = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.space[4]};
`

const DemoCard = styled(Card)`
  transition:
    transform 160ms ease,
    border-color 160ms ease,
    background-color 160ms ease;
`

const CardTitle = styled.h3`
  margin: 0;
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.fontSizes.md};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  letter-spacing: -0.01em;
`

const CardText = styled.p`
  margin: ${({ theme }) => theme.space[1]} 0 0;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  line-height: 1.6;
`

const accentStyles = css`
  position: relative;
  overflow: hidden;
  border-color: var(--color-primary);
  background-color: color-mix(
    in srgb,
    var(--color-primary) 8%,
    var(--color-surface)
  );

  &::after {
    content: '';
    position: absolute;
    inset-block: 0;
    inset-inline-end: 0;
    width: 0.35rem;
    background: linear-gradient(var(--color-primary), var(--color-accent));
  }
`

export function FoundationsSection() {
  const theme = useTheme()

  const objectStyles = {
    backgroundColor: theme.colors.primarySoft,
    borderColor: theme.colors.primary,
  }

  const templateStyles = css`
    border-color: ${theme.colors.borderStrong};

    &:hover {
      border-color: ${theme.colors.primary};
      transform: translateY(-2px);
    }
  `

  return (
    <Section
      id="foundations"
      eyebrow="01 · Foundations"
      title="The css prop, without ceremony."
      lead="Write styles as plain objects, tagged template literals, or a mix of both. Pass them straight to any element or styled component and let Emotion handle the class names."
    >
      <Layout>
        <Stack>
          <DemoCard css={objectStyles}>
            <CardTitle>Object styles</CardTitle>
            <CardText>
              Plain JavaScript objects, typed end-to-end by the theme.
            </CardText>
          </DemoCard>
          <DemoCard css={templateStyles}>
            <CardTitle>Template styles</CardTitle>
            <CardText>
              Nested selectors and hover states, written inline.
            </CardText>
          </DemoCard>
          <DemoCard css={[objectStyles, accentStyles]}>
            <CardTitle>Composed with arrays</CardTitle>
            <CardText>
              Merge shared fragments and one-off overrides without wrappers.
            </CardText>
          </DemoCard>
        </Stack>
        <CodeBlock
          code={FOUNDATIONS_CODE}
          label="foundations.tsx"
          aria-label="css prop examples"
        />
      </Layout>
    </Section>
  )
}
