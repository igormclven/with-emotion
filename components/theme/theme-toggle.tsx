'use client'

import styled from '@emotion/styled'
import { useId } from 'react'
import { MonitorIcon, MoonIcon, SunIcon } from '@/components/icons'
import { useThemeMode } from '@/theme/theme-mode-provider'
import type { ThemeMode } from '@/theme/theme-mode'

const OPTIONS: Array<{
  value: ThemeMode
  label: string
  Icon: typeof SunIcon
}> = [
  { value: 'light', label: 'Light', Icon: SunIcon },
  { value: 'dark', label: 'Dark', Icon: MoonIcon },
  { value: 'system', label: 'System', Icon: MonitorIcon },
]

const Fieldset = styled.fieldset`
  margin: 0;
  padding: 0;
  border: 0;
  min-inline-size: 0;
`

const Legend = styled.legend`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`

const Track = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.full};
  background-color: ${({ theme }) => theme.colors.surface};
  box-shadow: ${({ theme }) => theme.shadows.sm};
`

const Option = styled.label`
  position: relative;
  display: inline-flex;
  cursor: pointer;
`

const Radio = styled.input`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: 0;
  opacity: 0;
  pointer-events: none;

  &:checked + span {
    background-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.onPrimary};
  }

  &:focus-visible + span {
    outline: 2px solid ${({ theme }) => theme.colors.focus};
    outline-offset: 2px;
  }

  &:hover + span {
    color: ${({ theme }) => theme.colors.text};
  }

  &:checked:hover + span {
    color: ${({ theme }) => theme.colors.onPrimary};
  }
`

const Face = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.375rem 0.625rem;
  border-radius: ${({ theme }) => theme.radii.full};
  color: ${({ theme }) => theme.colors.textMuted};
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  line-height: 1;
  transition:
    background-color ${({ theme }) => theme.transitions.fast},
    color ${({ theme }) => theme.transitions.fast};
`

const LabelText = styled.span`
  @media (max-width: 559px) {
    display: none;
  }
`

const IconHolder = styled.span`
  display: inline-flex;
`

export function ThemeToggle() {
  const { mode, setMode } = useThemeMode()
  const groupName = useId()

  return (
    <Fieldset>
      <Legend>Color theme</Legend>
      <Track>
        {OPTIONS.map(({ value, label, Icon }) => (
          <Option key={value}>
            <Radio
              type="radio"
              name={groupName}
              value={value}
              checked={mode === value}
              onChange={() => setMode(value)}
              aria-label={`${label} theme`}
            />
            <Face>
              <IconHolder>
                <Icon aria-hidden="true" width="15" height="15" />
              </IconHolder>
              <LabelText>{label}</LabelText>
            </Face>
          </Option>
        ))}
      </Track>
    </Fieldset>
  )
}
