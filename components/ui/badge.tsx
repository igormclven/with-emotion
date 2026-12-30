'use client'

import styled from '@emotion/styled'

export type BadgeTone = 'neutral' | 'primary' | 'accent'

type BadgeProps = {
  $tone?: BadgeTone
}

export const Badge = styled('span', {
  shouldForwardProp: (prop) => prop !== '$tone',
})<BadgeProps>`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[2]};
  padding: ${({ theme }) => `${theme.space[1]} ${theme.space[3]}`};
  border-radius: ${({ theme }) => theme.radii.full};
  border: 1px solid
    ${({ theme, $tone = 'neutral' }) =>
      $tone === 'neutral' ? theme.colors.border : 'transparent'};
  background-color: ${({ theme, $tone = 'neutral' }) =>
    $tone === 'primary'
      ? theme.colors.primarySoft
      : $tone === 'accent'
        ? theme.colors.accentSoft
        : theme.colors.surface};
  color: ${({ theme, $tone = 'neutral' }) =>
    $tone === 'primary'
      ? theme.colors.primary
      : $tone === 'accent'
        ? theme.colors.accent
        : theme.colors.textMuted};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  letter-spacing: 0.02em;
  line-height: 1.4;
  white-space: nowrap;
`
