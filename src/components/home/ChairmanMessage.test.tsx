// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, expect, it } from 'vitest'
import { I18nProvider, LanguageSwitcher } from '../../lib/i18n'
import { chairmanCopy } from '../../lib/chairman-i18n'
import { ChairmanMessage } from './ChairmanMessage'

beforeEach(() => localStorage.clear())
afterEach(cleanup)
function mount() {
  return render(<I18nProvider><LanguageSwitcher /><ChairmanMessage /></I18nProvider>)
}

it('starts collapsed, reveals every remaining paragraph, and restores focus on collapse', () => {
  mount()
  const copy = chairmanCopy.en
  const toggle = screen.getByRole('button', { name: copy.readMore })
  const details = document.getElementById(toggle.getAttribute('aria-controls')!)!
  expect(toggle.getAttribute('aria-expanded')).toBe('false')
  expect(details.hidden).toBe(true)
  expect(screen.getByText(copy.paragraphs[0]).closest('[hidden]')).toBeNull()
  fireEvent.click(toggle)
  expect(toggle.getAttribute('aria-expanded')).toBe('true')
  expect(details.hidden).toBe(false)
  expect(Array.from(details.querySelectorAll('p'), p => p.textContent)).toEqual([...copy.paragraphs.slice(1), copy.motto])
  const end = details.querySelector('button')!
  end.focus()
  fireEvent.click(end)
  expect(details.hidden).toBe(true)
  expect(document.activeElement).toBe(toggle)
  expect(toggle.getAttribute('aria-expanded')).toBe('false')
})

it('localizes disclosure controls and preserves the selected expansion state across language changes', async () => {
  mount()
  fireEvent.click(screen.getByRole('button', { name: chairmanCopy.en.readMore }))
  for (const [language, label] of [['ur', 'Urdu'], ['sd', 'Sindhi']] as const) {
    fireEvent.click(screen.getByRole('button', { name: new RegExp(`${label}$`) }))
    const copy = chairmanCopy[language]
    await waitFor(() => expect(screen.getByRole('region', { name: copy.title }).getAttribute('dir')).toBe('rtl'))
    const toggle = screen.getAllByRole('button', { name: copy.showLess })[0]
    expect(toggle.getAttribute('aria-expanded')).toBe('true')
    expect(screen.getByText(copy.paragraphs[5]).closest('[hidden]')).toBeNull()
  }
  fireEvent.click(screen.getAllByRole('button', { name: chairmanCopy.sd.showLess })[0])
  expect(screen.getByRole('button', { name: chairmanCopy.sd.readMore }).getAttribute('aria-expanded')).toBe('false')
})

it('resets to collapsed on a fresh mount', () => {
  const { unmount } = mount()
  fireEvent.click(screen.getByRole('button', { name: chairmanCopy.en.readMore }))
  unmount()
  mount()
  expect(screen.getByRole('button', { name: chairmanCopy.en.readMore }).getAttribute('aria-expanded')).toBe('false')
})
