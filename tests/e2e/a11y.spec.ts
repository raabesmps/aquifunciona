import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { pages } from './pages'

for (const scheme of ['light', 'dark'] as const) {
  for (const page of pages) {
    test(`@axe ${page.path} (${scheme}) sem violação`, async ({ page: tab }) => {
      await tab.emulateMedia({ colorScheme: scheme })
      await tab.goto(page.path)
      const { violations } = await new AxeBuilder({ page: tab }).analyze()
      expect(violations).toEqual([])
    })
  }
}
