// The app background colour (Settings → Look → Background): a few presets that tint the page and
// the surfaces drawn on it, in both themes. Stored as one synced setting, `S.bgColor`, a preset
// key. The default (or any key this version does not know, e.g. a newer app's) leaves index.css
// alone. Nothing but a known key ever reaches the CSS custom properties.
//
// Dark presets replace the page and the four surface steps (index.css --bg … --surface-3), keeping
// the same lightness steps as the stock black so text and controls keep their contrast. Light
// presets only tint the page and the elevated backdrop; cards stay white.
export const DEFAULT_BG = 'default'

export const BACKGROUNDS = {
  default:  { label: 'Black' },
  graphite: { label: 'Graphite', dark: ['#141416', '#1b1b1e', '#252528', '#323236', '#414146'], light: ['#e7e7ec', '#efeff3'] },
  navy:     { label: 'Navy',     dark: ['#050f1f', '#0b1a2e', '#12263f', '#1b3452', '#27456a'], light: ['#e4ecf8', '#edf2fa'] },
  forest:   { label: 'Forest',   dark: ['#05130b', '#0b1f13', '#132b1d', '#1d3b29', '#2a4e38'], light: ['#e3f0e7', '#ecf4ef'] },
  plum:     { label: 'Plum',     dark: ['#12091a', '#1b0f25', '#261633', '#35204a', '#462c5f'], light: ['#efe7f6', '#f4eef9'] },
  wine:     { label: 'Wine',     dark: ['#190909', '#240f0f', '#331616', '#442020', '#5a2d2d'], light: ['#f6e7e7', '#f9eeee'] },
  slate:    { label: 'Slate',    dark: ['#0e1318', '#161d24', '#1f2933', '#2b3743', '#3a4856'], light: ['#e6ecf0', '#eef2f5'] },
}
export const BG_IDS = Object.keys(BACKGROUNDS)

const DARK_VARS = ['--bg', '--bg-el', '--surface', '--surface-2', '--surface-3']
const LIGHT_VARS = ['--bg', '--bg-el']
const ALL_VARS = DARK_VARS

/** The preset to draw: a known key, or the default. */
export function bgKey(S) {
  const k = S?.bgColor
  return typeof k === 'string' && Object.hasOwn(BACKGROUNDS, k) ? k : DEFAULT_BG
}

/** The page colour a preset has in `theme` ('dark' | 'light'), for the browser's theme-color meta. */
export function bgPage(key, theme) {
  const p = BACKGROUNDS[key]
  if (!p || !p[theme === 'light' ? 'light' : 'dark']) return theme === 'light' ? '#f2f2f7' : '#000000'
  return p[theme === 'light' ? 'light' : 'dark'][0]
}

/** Sets (or clears) the preset's custom properties on `el` for `theme`. */
export function applyBackground(el, key, theme) {
  const p = Object.hasOwn(BACKGROUNDS, key) ? BACKGROUNDS[key] : null
  const set = theme === 'light' ? p?.light : p?.dark
  if (!set) {
    delete el.dataset.bg
    for (const v of ALL_VARS) el.style.removeProperty(v)
    return
  }
  el.dataset.bg = key
  for (const v of ALL_VARS) el.style.removeProperty(v)
  const names = theme === 'light' ? LIGHT_VARS : DARK_VARS
  names.forEach((v, i) => el.style.setProperty(v, set[i]))
}
