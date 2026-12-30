'use client'

import styled from '@emotion/styled'
import { useId, useState, type ReactNode } from 'react'
import { RotateCcwIcon } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Section } from '@/components/ui/section'

const DEFAULTS = {
  radius: 24,
  padding: 32,
  hue: 248,
} as const

const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${({ theme }) => theme.space[6]};
  align-items: stretch;

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  }
`

const Controls = styled(Card)`
  display: grid;
  gap: ${({ theme }) => theme.space[5]};
  align-content: start;
`

const ControlsTitle = styled.h3`
  margin: 0;
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.fontSizes.md};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
`

const Control = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.space[2]};
`

const ControlHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space[4]};
`

const ControlLabel = styled.label`
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
`

const Output = styled.output`
  color: ${({ theme }) => theme.colors.textMuted};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: ${({ theme }) => theme.fontSizes.xs};
`

const Range = styled.input`
  width: 100%;
  margin: 0;
  accent-color: var(--color-primary);
  cursor: pointer;
`

const HueBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[2]};
`

const HueDot = styled.span`
  width: 0.75rem;
  height: 0.75rem;
  border-radius: ${({ theme }) => theme.radii.full};
  background-color: hsl(${({ $hue }: { $hue: number }) => $hue} 78% 58%);
`

const FooterRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space[3]};
  margin-top: ${({ theme }) => theme.space[1]};
`

const Hint = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: ${({ theme }) => theme.fontSizes.xs};
`

const PreviewColumn = styled.div`
  display: flex;
  min-width: 0;
`

type PreviewSurfaceProps = {
  $radius: number
  $padding: number
  $hue: number
}

const PreviewSurface = styled('div', {
  shouldForwardProp: (prop) => !prop.startsWith('$'),
})<PreviewSurfaceProps>`
  --preview-accent: hsl(${({ $hue }) => $hue} 78% 58%);
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: center;
  gap: ${({ theme }) => theme.space[3]};
  min-height: 21rem;
  padding: ${({ $padding }) => `${$padding}px`};
  border: 1px solid
    color-mix(in srgb, var(--preview-accent) 48%, var(--color-border));
  border-radius: ${({ $radius }) => `${$radius}px`};
  background:
    radial-gradient(
      110% 120% at 0% 0%,
      color-mix(in srgb, var(--preview-accent) 24%, transparent),
      transparent 62%
    ),
    ${({ theme }) => theme.colors.surface};
  box-shadow: 0 26px 60px -36px var(--preview-accent);
  transition:
    border-radius 160ms ease,
    padding 160ms ease,
    box-shadow 160ms ease,
    background 160ms ease;
`

const PreviewTag = styled('span', {
  shouldForwardProp: (prop) => prop !== '$hue',
})<{ $hue: number }>`
  align-self: flex-start;
  padding: ${({ theme }) => `${theme.space[1]} ${theme.space[3]}`};
  border-radius: ${({ theme }) => theme.radii.full};
  background-color: hsl(${({ $hue }) => $hue} 82% 90%);
  color: hsl(${({ $hue }) => $hue} 62% 26%);
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
`

const PreviewTitle = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.fontSizes['2xl']};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  letter-spacing: -0.02em;
  line-height: 1.15;
`

const PreviewText = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  line-height: 1.65;
`

const Readout = styled.p`
  margin: ${({ theme }) => theme.space[2]} 0 0;
  color: ${({ theme }) => theme.colors.textMuted};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: ${({ theme }) => theme.fontSizes.xs};
`

type RangeControlProps = {
  id: string
  label: string
  value: number
  displayValue: string
  min: number
  max: number
  step: number
  onChange: (value: number) => void
  accessory?: ReactNode
}

function RangeControl({
  id,
  label,
  value,
  displayValue,
  min,
  max,
  step,
  onChange,
  accessory,
}: RangeControlProps) {
  return (
    <Control>
      <ControlHeader>
        <ControlLabel htmlFor={id}>{label}</ControlLabel>
        <HueBadge>
          {accessory}
          <Output htmlFor={id}>{displayValue}</Output>
        </HueBadge>
      </ControlHeader>
      <Range
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </Control>
  )
}

export function PlaygroundSection() {
  const [radius, setRadius] = useState<number>(DEFAULTS.radius)
  const [padding, setPadding] = useState<number>(DEFAULTS.padding)
  const [hue, setHue] = useState<number>(DEFAULTS.hue)

  const radiusId = useId()
  const paddingId = useId()
  const hueId = useId()

  const reset = () => {
    setRadius(DEFAULTS.radius)
    setPadding(DEFAULTS.padding)
    setHue(DEFAULTS.hue)
  }

  return (
    <Section
      id="playground"
      eyebrow="03 · Dynamic props"
      title="Props in, styles out."
      lead="Drive a styled component with transient props. Only the values change — Emotion swaps the generated class on the fly, with no inline style objects and no custom props leaking to the DOM."
    >
      <Layout>
        <Controls>
          <ControlsTitle>Shape it live</ControlsTitle>
          <RangeControl
            id={radiusId}
            label="Corner radius"
            value={radius}
            displayValue={`${radius}px`}
            min={0}
            max={48}
            step={1}
            onChange={setRadius}
          />
          <RangeControl
            id={paddingId}
            label="Padding"
            value={padding}
            displayValue={`${padding}px`}
            min={12}
            max={56}
            step={2}
            onChange={setPadding}
          />
          <RangeControl
            id={hueId}
            label="Accent hue"
            value={hue}
            displayValue={`${hue}°`}
            min={0}
            max={360}
            step={1}
            onChange={setHue}
            accessory={<HueDot $hue={hue} aria-hidden="true" />}
          />
          <FooterRow>
            <Button type="button" $variant="secondary" onClick={reset}>
              <RotateCcwIcon aria-hidden="true" />
              Reset
            </Button>
            <Hint>defaults: 24px · 32px · 248°</Hint>
          </FooterRow>
        </Controls>
        <PreviewColumn>
          <PreviewSurface
            data-testid="playground-preview"
            $radius={radius}
            $padding={padding}
            $hue={hue}
          >
            <PreviewTag $hue={hue}>$transient props</PreviewTag>
            <PreviewTitle>Styled at runtime.</PreviewTitle>
            <PreviewText>
              Every control updates typed props on this component. Emotion
              generates a fresh class name for each combination and swaps it in.
            </PreviewText>
            <Readout>
              border-radius: {radius}px · padding: {padding}px · hue: {hue}°
            </Readout>
          </PreviewSurface>
        </PreviewColumn>
      </Layout>
    </Section>
  )
}
