import { expect, test, type Page } from '@playwright/test'

const background = (page: Page) => page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor)

for (const path of ['/', '/devplay']) {
  test(`${path}: o tema segue o sistema, troca no botão e a escolha fica guardada`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' })
    await page.goto(path)
    const dark = await background(page)
    await page.emulateMedia({ colorScheme: 'light' })
    const light = await background(page)
    expect(light).not.toBe(dark)

    await page.getByRole('button', { name: 'Tema claro ou escuro' }).click()
    expect(await background(page)).toBe(dark)
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    expect(await background(page)).toBe(dark)

    await page.getByRole('button', { name: 'Tema claro ou escuro' }).click()
    expect(await background(page)).toBe(light)
  })
}
