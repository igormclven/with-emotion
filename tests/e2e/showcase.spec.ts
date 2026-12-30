import { expect, test } from '@playwright/test'

test.describe('SSR styles', () => {
  test('home renders Emotion style tags in the initial HTML', async ({
    request,
  }) => {
    const response = await request.get('/')
    expect(response.ok()).toBe(true)

    const html = await response.text()
    expect(html).toMatch(/<style[^>]*data-emotion="emotion-global[^"]*"/)
    expect(html).toMatch(/<style[^>]*data-emotion="emotion [^"]+"/)
    expect(html).toContain('--color-primary:')
  })

  test('streaming route flushes styles for the streamed chunk', async ({
    request,
  }) => {
    const response = await request.get('/streaming')
    expect(response.ok()).toBe(true)

    const html = await response.text()
    expect(html).toContain('data-testid="streamed-panel"')
    expect(html).toMatch(/<style[^>]*data-emotion="emotion[^"]*"/)
    expect(html).toContain('Rendered on the server, styled in the stream.')
  })
})

test.describe('theme without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('home paints the light theme and styled layout', async ({ page }) => {
    await page.goto('/')

    const bodyBg = await page.evaluate(
      () => getComputedStyle(document.body).backgroundColor,
    )
    expect(bodyBg).not.toBe('rgba(0, 0, 0, 0)')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(
      page.getByRole('heading', { name: 'Object styles' }),
    ).toBeVisible()
  })

  test('dark preference applies without JavaScript', async ({ browser }) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      colorScheme: 'dark',
    })
    const page = await context.newPage()
    await page.goto('/')

    const theme = await page.locator('html').getAttribute('data-theme')
    expect(theme).toBeNull()

    const bodyBg = await page.evaluate(
      () => getComputedStyle(document.body).backgroundColor,
    )
    expect(bodyBg).toBe('rgb(14, 16, 22)')

    await context.close()
  })
})

test.describe('hydration and console health', () => {
  test('home loads, changes theme, navigates and reloads with no errors', async ({
    page,
  }) => {
    const errors: string[] = []
    page.on('console', (message) => {
      if (message.type() === 'error' || message.type() === 'warning') {
        errors.push(`${message.type()}: ${message.text()}`)
      }
    })
    page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`))

    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

    await page.getByText('Dark', { exact: true }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')

    await page.getByRole('link', { name: 'Streaming', exact: true }).click()
    await expect(page).toHaveURL(/\/streaming$/)
    await expect(page.getByTestId('streamed-panel')).toBeVisible({
      timeout: 10_000,
    })

    await page.reload()
    await expect(page.getByTestId('streamed-panel')).toBeVisible({
      timeout: 10_000,
    })

    expect(errors).toEqual([])
  })
})

test.describe('theme selector', () => {
  test('persists the choice and follows the system scheme', async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: 'dark' })
    await page.goto('/')

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')

    await page.getByText('Light', { exact: true }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')

    await page.getByText('System', { exact: true }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  })

  test('can be driven with the keyboard', async ({ page }) => {
    await page.goto('/')

    const light = page.getByRole('radio', { name: 'Light theme' })
    await light.focus()
    await page.keyboard.press('Space')

    await expect(light).toBeChecked()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  })
})

test.describe('playground and navigation', () => {
  test('sliders update the preview and Reset restores defaults', async ({
    page,
  }) => {
    await page.goto('/')

    const preview = page.getByTestId('playground-preview')
    const radius = page.getByLabel('Corner radius')
    await radius.fill('4')

    await expect(preview).toContainText('border-radius: 4px')

    await page.getByRole('button', { name: 'Reset' }).click()
    await expect(preview).toContainText('border-radius: 24px')
  })

  test('anchor navigation reaches the sections', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('link', { name: 'Theming' }).click()

    await expect(page).toHaveURL(/#theming$/)
    await expect(
      page.getByRole('heading', { name: /One theme object/ }),
    ).toBeVisible()
  })
})

test.describe('not found and responsive smoke', () => {
  test('renders a styled 404', async ({ page }) => {
    const response = await page.goto('/missing-page')
    expect(response?.status()).toBe(404)
    await expect(
      page.getByRole('heading', { name: 'This page does not exist.' }),
    ).toBeVisible()
  })

  test('no horizontal scroll on common viewports', async ({ page }) => {
    for (const viewport of [
      { width: 360, height: 800 },
      { width: 768, height: 1024 },
      { width: 1440, height: 900 },
    ]) {
      await page.setViewportSize(viewport)
      await page.goto('/')
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      )
      expect(overflow, `overflow at ${viewport.width}px`).toBeLessThanOrEqual(0)
    }
  })
})
