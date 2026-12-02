import { expect, test } from '@playwright/test'
import { chairmanCopy } from '../src/lib/chairman-i18n'

const cases = [
  { code: 'en', title: 'English', dir: 'ltr' },
  { code: 'ur', title: 'Urdu', dir: 'rtl' },
  { code: 'sd', title: 'Sindhi', dir: 'rtl' },
] as const

for (const viewport of [{ width: 320, height: 568 }, { width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 1024, height: 768 }, { width: 1280, height: 720 }, { width: 1440, height: 900 }, { width: 1920, height: 1080 }]) {
  test(`leadership content and layout at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.goto('/')
    const section = page.locator('.welcome-chairman')
    for (const { code, title, dir } of cases) {
      await page.getByRole('button', { name: new RegExp(`${title}$`) }).click()
      const copy = chairmanCopy[code]
      await expect(section).toHaveAttribute('dir', dir)
      await expect(section).toHaveAttribute('lang', code)
      await expect(section.getByRole('heading', { name: copy.title })).toBeVisible()
      await expect(section.locator('.chairman-name')).toHaveText(copy.name)
      const preview = section.locator('.chairman-body .chairman-content > p')
      const details = section.locator('.chairman-details')
      const toggle = section.locator('.chairman-body .chairman-toggle')
      await expect(preview).toHaveText([copy.greeting, copy.paragraphs[0]])
      await expect(toggle).toHaveText(copy.readMore)
      await expect(toggle).toHaveAttribute('aria-expanded', 'false')
      await expect(toggle).toHaveAttribute('aria-controls', (await details.getAttribute('id'))!)
      await expect(details).toBeHidden()
      await expect(details.locator('p')).toHaveText([...copy.paragraphs.slice(1), copy.motto])
      const image = section.getByRole('img', { name: copy.photoAlt })
      await expect(image).toBeVisible()
      await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth === 1122 && el.naturalHeight === 1402)).toBe(true)
      expect(await image.evaluate(el => getComputedStyle(el.parentElement!).backgroundImage)).toContain('linear-gradient')
      await expect(page.locator('.welcome-account a[href="/login"]')).toBeVisible()
      await expect(page.locator('.welcome-account a[href="/signup"]')).toBeVisible()
      await expect(page.locator('.welcome-program-grid a')).toHaveCount(4)
      await page.evaluate(async () => {
        await document.fonts.ready
        window.scrollTo({ top: 0, behavior: 'instant' })
      })
      if (viewport.width >= 1024) {
        await expect(page.locator('.welcome-description')).toBeHidden()
        await expect(page.locator('.welcome-links--intro')).toBeHidden()
        await expect(page.locator('.welcome-links--desktop')).toBeVisible()
        await expect(page.locator('.welcome-account a[href="/login"]')).toBeInViewport({ ratio: 1 })
        await expect(page.locator('.welcome-account a[href="/signup"]')).toBeInViewport({ ratio: 1 })
      } else {
        await expect(page.locator('.welcome-description')).toBeVisible()
        await expect(page.locator('.welcome-links--intro')).toBeVisible()
        await expect(page.locator('.welcome-links--desktop')).toBeHidden()
        if (viewport.width < 768) {
          const profile = await section.locator('.chairman-profile').boundingBox()
          const greeting = await section.locator('.chairman-greeting').boundingBox()
          expect(profile!.y + profile!.height).toBeLessThanOrEqual(greeting!.y + 1)
        }
      }
      const geometry = await page.evaluate(() => {
        const rect = (s: string) => document.querySelector(s)!.getBoundingClientRect().toJSON()
        return { chairman: rect('.welcome-chairman'), membership: rect('.welcome-membership-column'), programs: rect('.welcome-programs'), overflow: document.documentElement.scrollWidth > innerWidth + 1 }
      })
      expect(geometry.overflow).toBe(false)
      if (viewport.width >= 1024) {
        if (dir === 'ltr') expect(geometry.chairman.right).toBeLessThanOrEqual(geometry.membership.left + 1)
        else expect(geometry.membership.right).toBeLessThanOrEqual(geometry.chairman.left + 1)
      } else expect(geometry.membership.bottom).toBeLessThanOrEqual(geometry.chairman.top + 1)
      const heroBottom = Math.max(geometry.chairman.bottom, geometry.membership.bottom)
      expect(geometry.programs.top).toBeGreaterThanOrEqual(heroBottom - 1)
      expect(geometry.programs.top - heroBottom).toBeLessThan(80)
      const collapsedHeight = geometry.chairman.height
      await toggle.focus()
      await toggle.press('Enter')
      await expect(toggle).toHaveAttribute('aria-expanded', 'true')
      await expect(toggle).toHaveText(copy.showLess)
      await expect(details).toBeVisible()
      await expect(details.locator('p').last()).toBeVisible()
      const expandedGeometry = await section.evaluate(el => ({ card: el.getBoundingClientRect().toJSON(), details: el.querySelector('.chairman-details')!.getBoundingClientRect().toJSON(), overflow: document.documentElement.scrollWidth > innerWidth + 1 }))
      expect(expandedGeometry.card.height).toBeGreaterThan(collapsedHeight)
      expect(expandedGeometry.details.width / expandedGeometry.card.width).toBeGreaterThan(.75)
      expect(expandedGeometry.overflow).toBe(false)
      await details.getByRole('button', { name: copy.showLess }).click()
      await expect(details).toBeHidden()
      await expect(toggle).toBeFocused()
      await expect(toggle).toHaveText(copy.readMore)
      await expect.poll(async () => Math.abs((await section.boundingBox())!.height - collapsedHeight)).toBeLessThan(2)
    }
  })
}

test('membership routes remain accessible and leadership is home-only', async ({ page }) => {
  await page.goto('/')
  const toggle = page.locator('.chairman-body .chairman-toggle')
  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-expanded', 'true')
  await page.reload()
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await expect(page.locator('.welcome-account a[href="/login"]')).toHaveAttribute('href', '/login')
  await expect(page.locator('.welcome-account a[href="/signup"]')).toHaveAttribute('href', '/signup')
  for (const path of ['/login', '/signup']) {
    await page.goto(path)
    await expect(page.locator('.welcome-chairman')).toHaveCount(0)
    await expect(page.locator('#email')).toBeVisible()
  }
})
