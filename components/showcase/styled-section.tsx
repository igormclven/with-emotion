'use client'

import { css, type Theme } from '@emotion/react'
import styled from '@emotion/styled'
import { bounce } from './keyframes'
import { Card } from '@/components/ui/card'
import { CodeBlock } from '@/components/ui/code'
import { Section } from '@/components/ui/section'

const STYLED_CODE = [
  'const basicStyles = ({ theme }) => css`',
  '  border: 1px solid ${theme.colors.borderStrong};',
  '  border-radius: ${theme.radii.md};',
  '`',
  '',
  'const Basic = styled.div`${basicStyles};`',
  '',
  'const Combined = styled.div`',
  '  ${basicStyles};',
  '  &:hover { background: ${({ theme }) => theme.colors.primary}; }',
  '`',
  '',
  'const Animated = styled(Combined)`',
  '  animation: ${bounce} 0.25s infinite ease-in-out alternate;',
  '`',
  '',
  '<Action as="a" href="#styled">Renders as an anchor</Action>',
].join('\n')

const basicStyles = ({ theme }: { theme: Theme }) => css`
  padding: ${theme.space[3]} ${theme.space[5]};
  border: 1px solid ${theme.colors.borderStrong};
  border-radius: ${theme.radii.md};
  background-color: ${theme.colors.surface};
  color: ${theme.colors.primary};
  font-weight: ${theme.fontWeights.semibold};
  box-shadow:
    5px 5px 0 0 var(--color-primary-soft),
    10px 10px 0 0 var(--color-accent-soft);
  transition: all 140ms ease;
`

const Basic = styled.div`
  ${basicStyles};
`

const hoverStyles = ({ theme }: { theme: Theme }) => css`
  &:hover {
    background-color: ${theme.colors.primary};
    border-color: ${theme.colors.primary};
    color: ${theme.colors.onPrimary};
    box-shadow:
      -6px -6px 0 0 var(--color-primary-soft),
      -12px -12px 0 0 var(--color-accent-soft);
  }
`

const Combined = styled.div`
  ${basicStyles};
  ${hoverStyles};

  & code {
    padding: 0.05em 0.3em;
    border-radius: 0.25rem;
    background-color: var(--color-accent-soft);
    color: var(--color-accent);
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.9em;
  }
`

const Animated = styled(Combined)`
  animation: ${bounce} 0.25s infinite ease-in-out alternate;
`

const ExtendedBasic = styled(Basic)`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  letter-spacing: 0.08em;
  text-transform: uppercase;
`

const Action = styled.button<{ href?: string }>`
  padding: ${({ theme }) => `${theme.space[3]} ${theme.space[5]}`};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: ${({ theme }) => theme.radii.full};
  background-color: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  text-decoration: none;
  cursor: pointer;
  transition:
    border-color ${({ theme }) => theme.transitions.fast},
    color ${({ theme }) => theme.transitions.fast};

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primary};
  }
`

type Tone = 'primary' | 'accent'

const TonePill = styled('span', {
  shouldForwardProp: (prop) => prop !== 'tone',
})<{ tone: Tone }>`
  display: inline-flex;
  align-items: center;
  padding: ${({ theme }) => `${theme.space[2]} ${theme.space[4]}`};
  border-radius: ${({ theme }) => theme.radii.full};
  background-color: ${({ theme, tone }) =>
    tone === 'accent' ? theme.colors.accentSoft : theme.colors.primarySoft};
  color: ${({ theme, tone }) =>
    tone === 'accent' ? theme.colors.accent : theme.colors.primary};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
`

const TileGrid = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.space[4]};
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
`

const Tile = styled(Card)`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[4]};
  min-width: 0;
`

const TileTag = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: ${({ theme }) => theme.fontSizes.xs};
`

const TileStage = styled.div`
  display: grid;
  place-items: center;
  flex: 1;
  min-height: 9.5rem;
  padding: ${({ theme }) => theme.space[8]};
  overflow: hidden;
  border-radius: ${({ theme }) => theme.radii.md};
  background-color: ${({ theme }) => theme.colors.surfaceMuted};
  background-image: radial-gradient(
    var(--color-border-strong) 1px,
    transparent 1px
  );
  background-size: 14px 14px;
`

const TileCaption = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  line-height: 1.55;
`

const CodeRow = styled.div`
  margin-top: ${({ theme }) => theme.space[6]};
`

export function StyledSection() {
  return (
    <Section
      id="styled"
      eyebrow="02 · Styled components"
      title="styled(), composed the way you like."
      lead="Build primitives with styled, extend them, switch their rendered element with as, and keep custom props off the DOM with shouldForwardProp. Hover the tiles — the old favourites are still here."
    >
      <TileGrid>
        <Tile>
          <TileTag>styled.div</TileTag>
          <TileStage>
            <Basic>Cool Styles</Basic>
          </TileStage>
          <TileCaption>
            Theme-driven colors and offset shadows on a simple styled div.
          </TileCaption>
        </Tile>
        <Tile>
          <TileTag>css fragments</TileTag>
          <TileStage>
            <Combined>
              With <code>:hover</code>.
            </Combined>
          </TileStage>
          <TileCaption>
            Shared style functions composed with nested selectors.
          </TileCaption>
        </Tile>
        <Tile>
          <TileTag>styled(Combined) + keyframes</TileTag>
          <TileStage>
            <Animated>Let’s bounce.</Animated>
          </TileStage>
          <TileCaption>
            Keyframe animations that respect prefers-reduced-motion.
          </TileCaption>
        </Tile>
        <Tile>
          <TileTag>styled(Basic)</TileTag>
          <TileStage>
            <ExtendedBasic>Extended</ExtendedBasic>
          </TileStage>
          <TileCaption>
            Extend an existing styled component and layer on new traits.
          </TileCaption>
        </Tile>
        <Tile>
          <TileTag>as prop</TileTag>
          <TileStage>
            <Action as="a" href="#styled">
              Renders as an anchor
            </Action>
          </TileStage>
          <TileCaption>
            Keep the styles, change the element that renders them.
          </TileCaption>
        </Tile>
        <Tile>
          <TileTag>shouldForwardProp</TileTag>
          <TileStage>
            <TonePill tone="accent">Accent tone</TonePill>
          </TileStage>
          <TileCaption>
            Custom tone stays off the DOM while the style still reads it.
          </TileCaption>
        </Tile>
      </TileGrid>
      <CodeRow>
        <CodeBlock
          code={STYLED_CODE}
          label="styled.tsx"
          aria-label="styled component examples"
        />
      </CodeRow>
    </Section>
  )
}
