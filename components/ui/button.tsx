'use client'

import { css, type Theme } from '@emotion/react'
import styled from '@emotion/styled'
import Link from 'next/link'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost'

type ButtonStyleProps = {
  theme: Theme
  $variant?: ButtonVariant
}

const buttonStyles = ({ theme, $variant = 'primary' }: ButtonStyleProps) => css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${theme.space[2]};
  min-height: 2.75rem;
  padding: ${theme.space[2]} ${theme.space[5]};
  border: 1px solid transparent;
  border-radius: ${theme.radii.full};
  font-family: ${theme.fonts.sans};
  font-size: ${theme.fontSizes.sm};
  font-weight: ${theme.fontWeights.semibold};
  line-height: 1;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition:
    transform ${theme.transitions.fast},
    background-color ${theme.transitions.fast},
    border-color ${theme.transitions.fast},
    color ${theme.transitions.fast},
    box-shadow ${theme.transitions.fast};

  &:hover {
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }

  ${
    $variant === 'primary' &&
    css`
      background-color: ${theme.colors.primary};
      color: ${theme.colors.onPrimary};

      &:hover {
        background-color: ${theme.colors.primaryHover};
        box-shadow: ${theme.shadows.md};
      }
    `
  }

  ${
    $variant === 'secondary' &&
    css`
      background-color: ${theme.colors.surface};
      color: ${theme.colors.text};
      border-color: ${theme.colors.borderStrong};

      &:hover {
        border-color: ${theme.colors.primary};
        color: ${theme.colors.primary};
      }
    `
  }

  ${
    $variant === 'ghost' &&
    css`
      background-color: transparent;
      color: ${theme.colors.textMuted};

      &:hover {
        background-color: ${theme.colors.surfaceMuted};
        color: ${theme.colors.text};
      }
    `
  }
`

export type ButtonProps = {
  $variant?: ButtonVariant
}

export const Button = styled('button', {
  shouldForwardProp: (prop) => prop !== '$variant',
})<ButtonProps>`
  ${buttonStyles};
`

export const ButtonLink = styled(Link, {
  shouldForwardProp: (prop) => prop !== '$variant',
})<ButtonProps>`
  ${buttonStyles};
`
