import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeProvider } from '@emotion/react'
import { describe, expect, it } from 'vitest'
import { ThemeToggle } from '@/components/theme/theme-toggle'
import { ThemeModeProvider } from '@/theme/theme-mode-provider'
import { theme } from '@/theme/theme'

function renderToggle() {
  return render(
    <ThemeProvider theme={theme}>
      <ThemeModeProvider>
        <ThemeToggle />
      </ThemeModeProvider>
    </ThemeProvider>,
  )
}

describe('ThemeToggle', () => {
  it('renders an accessible radio group with the three modes', () => {
    renderToggle()

    expect(
      screen.getByRole('group', { name: 'Color theme' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('radio', { name: 'Light theme' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('radio', { name: 'Dark theme' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('radio', { name: 'System theme' }),
    ).toBeInTheDocument()
  })

  it('starts on system and switches to dark, persisting the choice', async () => {
    renderToggle()

    expect(screen.getByRole('radio', { name: 'System theme' })).toBeChecked()

    await userEvent.click(screen.getByText('Dark'))

    expect(screen.getByRole('radio', { name: 'Dark theme' })).toBeChecked()
    expect(window.localStorage.getItem('with-emotion:theme-mode')).toBe('dark')
    expect(document.documentElement.dataset.theme).toBe('dark')
  })

  it('is operable with the keyboard', async () => {
    renderToggle()

    const light = screen.getByRole('radio', { name: 'Light theme' })
    light.focus()
    await userEvent.keyboard(' ')

    expect(light).toBeChecked()
    expect(document.documentElement.dataset.theme).toBe('light')
  })
})
