'use client'

import { css, useTheme } from '@emotion/react'
import styled from '@emotion/styled'
import { Fragment } from 'react'
import { darkPalette, lightPalette, type Palette } from '@/theme/palettes'
import { tokens } from '@/theme/tokens'
import { Card } from '@/components/ui/card'
import { CodeBlock } from '@/components/ui/code'
import { Section } from '@/components/ui/section'
import { useThemeMode } from '@/theme/theme-mode-provider'

const THEME_CODE = [
  "import { useTheme } from '@emotion/react'",
  '',
  'export function Swatch() {',
  '  const theme = useTheme()',
  '',
  '  return (',
  '    <div',
  '      css={{',
  '        padding: theme.space[4],',
  '        borderRadius: theme.radii.md,',
  '        background: theme.colors.surface,',
  '        color: theme.colors.text,',
  '      }}',
  '    >',
  '      Typed tokens, light and dark.',
  '    </div>',
  '  )',
  '}',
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
  gap: ${({ theme }) => theme.space[5]};
`

const Block = styled(Card)`
  display: grid;
  gap: ${({ theme }) => theme.space[4]};
`

const BlockTitle = styled.h3`
  margin: 0;
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.fontSizes.md};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
`

const BlockNote = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  line-height: 1.6;
`

const SwatchGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 8.5rem), 1fr));
  gap: ${({ theme }) => theme.space[3]};
`

type SwatchProps = {
  $color: string
  $textColor?: string
}

const SwatchTile = styled.div<SwatchProps>`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 4.75rem;
  padding: ${({ theme }) => theme.space[3]};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  background-color: ${({ $color }) => $color};
  color: ${({ $textColor, theme }) => $textColor ?? theme.colors.text};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  line-height: 1.3;
`

const SWATCH_KEYS: Array<{ key: keyof Palette; label: string }> = [
  { key: 'bg', label: 'bg' },
  { key: 'surface', label: 'surface' },
  { key: 'surfaceMuted', label: 'surfaceMuted' },
  { key: 'text', label: 'text' },
  { key: 'textMuted', label: 'textMuted' },
  { key: 'primary', label: 'primary' },
  { key: 'primarySoft', label: 'primarySoft' },
  { key: 'accent', label: 'accent' },
  { key: 'accentSoft', label: 'accentSoft' },
  { key: 'border', label: 'border' },
  { key: 'focus', label: 'focus' },
  { key: 'selection', label: 'selection' },
]

const SCALE_ROWS = [
  { name: 'space.2', value: tokens.space[2] },
  { name: 'space.4', value: tokens.space[4] },
  { name: 'space.6', value: tokens.space[6] },
  { name: 'radii.sm', value: tokens.radii.sm },
  { name: 'radii.lg', value: tokens.radii.lg },
  { name: 'fontSizes.sm', value: tokens.fontSizes.sm },
  { name: 'fontSizes.xl', value: tokens.fontSizes.xl },
  { name: 'fontSizes.display', value: tokens.fontSizes.display },
] as const

const ScaleList = styled.dl`
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr);
  gap: ${({ theme }) => `${theme.space[2]} ${theme.space[4]}`};
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: ${({ theme }) => theme.fontSizes.xs};
`

const ScaleTerm = styled.dt`
  color: ${({ theme }) => theme.colors.textMuted};
`

const ScaleValue = styled.dd`
  margin: 0;
  color: ${({ theme }) => theme.colors.text};
  overflow-wrap: anywhere;
`

const SpacingRow = styled.div`
  display: flex;
  align-items: flex-end;
  gap: ${({ theme }) => theme.space[3]};
`

const SpacingBlock = styled.span<{ $size: string }>`
  display: block;
  width: ${({ $size }) => $size};
  height: 1.5rem;
  border-radius: ${({ theme }) => theme.radii.xs};
  background: linear-gradient(
    135deg,
    var(--color-primary),
    var(--color-accent)
  );
`

const RadiusRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space[3]};
`

const RadiusBox = styled.span<{ $radius: string }>`
  display: grid;
  place-items: center;
  width: 3.25rem;
  height: 3.25rem;
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: ${({ $radius }) => $radius};
  background-color: ${({ theme }) => theme.colors.surfaceMuted};
  color: ${({ theme }) => theme.colors.textMuted};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.625rem;
`

const GlobalCode = [
  '// theme/global-styles.tsx',
  'export const globalStyles = css`',
  '  :root {',
  '    color-scheme: light;',
  '    ${paletteToCssVariables(lightPalette)}',
  '  }',
  '  :root[data-theme="dark"] {',
  '    color-scheme: dark;',
  '    ${paletteToCssVariables(darkPalette)}',
  '  }',
  '`',
].join('\n')

function PaletteGrid({ palette, name }: { palette: Palette; name: string }) {
  return (
    <SwatchGrid aria-label={`${name} palette`}>
      {SWATCH_KEYS.map(({ key, label }) => (
        <SwatchTile
          key={key}
          $color={palette[key]}
          $textColor={
            key === 'primary'
              ? palette.onPrimary
              : key === 'accent'
                ? palette.onAccent
                : key === 'text'
                  ? palette.bg
                  : undefined
          }
        >
          <span>{label}</span>
          <span>{palette[key]}</span>
        </SwatchTile>
      ))}
    </SwatchGrid>
  )
}

export function ThemingSection() {
  const theme = useTheme()
  const { mode } = useThemeMode()

  return (
    <Section
      id="theming"
      eyebrow="06 · Theming & tokens"
      title="One theme object, two palettes, zero flash."
      lead="Every color is a CSS custom property emitted by an Emotion Global. The theme object only carries var(--color-*) references, so switching data-theme on <html> repaints the whole app without re-rendering React — and the inline script applies it before first paint."
    >
      <Layout>
        <Stack>
          <Block>
            <BlockTitle>Light palette</BlockTitle>
            <BlockNote>
              Warm paper background with indigo primary and terracotta accent.
              Text and muted text keep AA contrast on both surfaces.
            </BlockNote>
            <PaletteGrid palette={lightPalette} name="Light" />
          </Block>
          <Block>
            <BlockTitle>Dark palette</BlockTitle>
            <BlockNote>
              Deep slate background with a soft periwinkle primary and coral
              accent. Same token names, different values.
            </BlockNote>
            <PaletteGrid palette={darkPalette} name="Dark" />
          </Block>
          <Block>
            <BlockTitle>Active mode</BlockTitle>
            <BlockNote>
              The theme mode provider exposes <code>mode</code> (light, dark or
              system) and <code>setMode</code>. The resolved palette is written
              to <code>data-theme</code> on the root element; the current
              selection is{' '}
              <span
                css={css`
                  color: ${theme.colors.primary};
                  font-family: ${theme.fonts.mono};
                `}
              >
                {mode}
              </span>
              .
            </BlockNote>
          </Block>
        </Stack>
        <Stack>
          <Block>
            <BlockTitle>Spacing scale</BlockTitle>
            <BlockNote>
              A 4px-based scale shared by padding, margin and gap. Values are
              rem strings so the whole layout follows the user font size.
            </BlockNote>
            <SpacingRow aria-hidden="true">
              <SpacingBlock $size={tokens.space[2]} />
              <SpacingBlock $size={tokens.space[4]} />
              <SpacingBlock $size={tokens.space[6]} />
              <SpacingBlock $size={tokens.space[8]} />
              <SpacingBlock $size={tokens.space[10]} />
            </SpacingRow>
          </Block>
          <Block>
            <BlockTitle>Radii</BlockTitle>
            <RadiusRow aria-label="Radius tokens">
              <RadiusBox $radius={tokens.radii.xs}>xs</RadiusBox>
              <RadiusBox $radius={tokens.radii.sm}>sm</RadiusBox>
              <RadiusBox $radius={tokens.radii.md}>md</RadiusBox>
              <RadiusBox $radius={tokens.radii.lg}>lg</RadiusBox>
              <RadiusBox $radius={tokens.radii.xl}>xl</RadiusBox>
              <RadiusBox $radius={tokens.radii.full}>full</RadiusBox>
            </RadiusRow>
          </Block>
          <Block>
            <BlockTitle>Type and spacing tokens</BlockTitle>
            <ScaleList>
              {SCALE_ROWS.map(({ name, value }) => (
                <Fragment key={name}>
                  <ScaleTerm>{name}</ScaleTerm>
                  <ScaleValue>{value}</ScaleValue>
                </Fragment>
              ))}
            </ScaleList>
          </Block>
          <CodeBlock
            code={THEME_CODE}
            label="swatch.tsx"
            aria-label="useTheme example"
          />
          <CodeBlock
            code={GlobalCode}
            label="global-styles.tsx"
            aria-label="Global styles example"
          />
        </Stack>
      </Layout>
    </Section>
  )
}
