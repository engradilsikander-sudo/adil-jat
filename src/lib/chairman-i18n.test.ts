import { describe, expect, it } from 'vitest'
import { CHAIRMAN_PHOTO, chairmanCopy } from './chairman-i18n'

describe('chairman message', () => {
  it('retains the complete supplied English message and identity', () => {
    expect(chairmanCopy.en.name).toBe('Abdul Razzaque Bajwa')
    expect(chairmanCopy.en.greeting).toBe('Dear Members, Respected Elders and Community Fellows,')
    expect(chairmanCopy.en.paragraphs).toHaveLength(6)
    expect(chairmanCopy.en.paragraphs[0]).toContain('unity, brotherhood, integrity and selfless service.')
    expect(chairmanCopy.en.paragraphs[5]).toBe('Let us move forward with determination, mutual respect and an unwavering commitment to the welfare of our community and society at large.')
    expect(chairmanCopy.en.motto).toBe('United in Purpose. Driven by Compassion. Committed to Progress.')
    expect(CHAIRMAN_PHOTO).toBe('/jas/chairman.webp')
  })
  it('provides complete translated sections in all supported languages', () => {
    expect(Object.keys(chairmanCopy)).toEqual(['en', 'ur', 'sd'])
    for (const copy of Object.values(chairmanCopy)) {
      expect(copy.paragraphs).toHaveLength(6)
      expect(copy.paragraphs.every(p => p.length > 40)).toBe(true)
      for (const text of [copy.eyebrow, copy.title, copy.name, copy.greeting, copy.motto, copy.designation, copy.photoAlt, copy.readMore, copy.showLess]) {
        expect(text.trim().length).toBeGreaterThan(0)
      }
    }
    expect(Object.values(chairmanCopy).map(copy => copy.readMore)).toEqual(['Read full message', 'مکمل پیغام پڑھیں', 'مڪمل پيغام پڙهو'])
    expect(Object.values(chairmanCopy).map(copy => copy.showLess)).toEqual(['Show less', 'مختصر کریں', 'مختصر ڪريو'])
    expect(chairmanCopy.ur.paragraphs).not.toEqual(chairmanCopy.en.paragraphs)
    expect(chairmanCopy.sd.paragraphs).not.toEqual(chairmanCopy.en.paragraphs)
  })
})
