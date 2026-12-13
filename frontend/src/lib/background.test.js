// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest'
import { BACKGROUNDS, BG_IDS, bgKey, bgPage, applyBackground } from './background.js'
import { contrast } from './accent.js'
import { searchSettings } from '../views/settings-pages.js'

describe('bgKey', () => {
  it('draws a known preset, otherwise the default', () => {
    expect(bgKey({ bgColor: 'navy' })).toBe('navy')
    expect(bgKey({})).toBe('default')
    expect(bgKey({ bgColor: 'toString' })).toBe('default')
    expect(bgKey({ bgColor: 'red;}' })).toBe('default')
    expect(bgKey({ bgColor: 7 })).toBe('default')
    expect(bgKey(null)).toBe('default')
  })
})

describe('applyBackground', () => {
  it('sets the dark surfaces, and clears them again for the default', () => {
    const el = document.createElement('div')
    applyBackground(el, 'navy', 'dark')
    expect(el.dataset.bg).toBe('navy')
    expect(el.style.getPropertyValue('--bg')).toBe('#050f1f')
    expect(el.style.getPropertyValue('--surface-3')).toBe('#27456a')
    applyBackground(el, 'default', 'dark')
    expect(el.dataset.bg).toBeUndefined()
    expect(el.style.getPropertyValue('--bg')).toBe('')
    expect(el.style.getPropertyValue('--surface')).toBe('')
  })
  it('tints only the page in light and drops the dark surfaces on the way', () => {
    const el = document.createElement('div')
    applyBackground(el, 'plum', 'dark')
    applyBackground(el, 'plum', 'light')
    expect(el.style.getPropertyValue('--bg')).toBe('#efe7f6')
    expect(el.style.getPropertyValue('--surface')).toBe('')
  })
  it('ignores an unknown key', () => {
    const el = document.createElement('div')
    applyBackground(el, 'nope', 'dark')
    expect(el.dataset.bg).toBeUndefined()
    expect(el.style.getPropertyValue('--bg')).toBe('')
  })
})

describe('the presets stay readable', () => {
  it('white text clears 12:1 on every dark page and 7:1 on every dark control', () => {
    for (const id of BG_IDS.filter(i => BACKGROUNDS[i].dark)) {
      const [bg, , surface, , s3] = BACKGROUNDS[id].dark
      expect(contrast('#ffffff', bg), id).toBeGreaterThan(12)
      expect(contrast('#ffffff', surface), id).toBeGreaterThan(10)
      expect(contrast('#ffffff', s3), id).toBeGreaterThan(7)
    }
  })
  it('black text clears 14:1 on every light page', () => {
    for (const id of BG_IDS.filter(i => BACKGROUNDS[i].light)) expect(contrast('#000000', BACKGROUNDS[id].light[0]), id).toBeGreaterThan(14)
  })
  it('the theme-color meta follows', () => {
    expect(bgPage('default', 'dark')).toBe('#000000')
    expect(bgPage('default', 'light')).toBe('#f2f2f7')
    expect(bgPage('forest', 'dark')).toBe('#05130b')
  })
})

describe('settings search', () => {
  it('finds the row by what a person would type', () => {
    for (const q of ['background', 'navy', 'wallpaper']) expect(searchSettings(q, {}).map(h => h.title), q).toContain('Background color')
  })
})
