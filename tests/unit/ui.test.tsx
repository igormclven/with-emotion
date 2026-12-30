import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeProvider } from '@emotion/react'
import { describe, expect, it, vi } from 'vitest'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PlaygroundSection } from '@/components/showcase/playground-section'
import { theme } from '@/theme/theme'

function renderWithTheme(ui: React.ReactElement) {
  return render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>)
}

describe('UI primitives', () => {
  it('renders a Button with its children and handles clicks', async () => {
    const onClick = vi.fn()
    renderWithTheme(<Button onClick={onClick}>Save</Button>)

    const button = screen.getByRole('button', { name: 'Save' })
    await userEvent.click(button)

    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('does not forward the transient $variant prop to the DOM', () => {
    renderWithTheme(<Button $variant="secondary">Secondary</Button>)

    const button = screen.getByRole('button', { name: 'Secondary' })
    expect(button).not.toHaveAttribute('$variant')
    expect(button).not.toHaveAttribute('variant')
  })

  it('does not forward the transient $tone prop on Badge', () => {
    renderWithTheme(<Badge $tone="accent">Accent</Badge>)

    const badge = screen.getByText('Accent')
    expect(badge).not.toHaveAttribute('$tone')
    expect(badge).not.toHaveAttribute('tone')
  })
})

describe('PlaygroundSection', () => {
  it('updates the preview when a control changes', async () => {
    renderWithTheme(<PlaygroundSection />)

    const preview = screen.getByTestId('playground-preview')
    const initialText = preview.textContent

    const radius = screen.getByLabelText('Corner radius')
    fireEvent.change(radius, { target: { value: '4' } })

    expect(preview.textContent).not.toBe(initialText)
    expect(preview.textContent).toContain('border-radius: 4px')
  })

  it('restores the defaults with the Reset button', async () => {
    renderWithTheme(<PlaygroundSection />)

    const preview = screen.getByTestId('playground-preview')
    const radius = screen.getByLabelText('Corner radius')

    fireEvent.change(radius, { target: { value: '4' } })
    await userEvent.click(screen.getByRole('button', { name: 'Reset' }))

    expect(preview.textContent).toContain('border-radius: 24px')
    expect(preview.textContent).toContain('padding: 32px')
  })
})
