/**
 * 字号令牌。
 *
 * `font-size` 是根字号（决定 rem 基准），其余键名即 CSS 变量。
 */
export const baseFontSize = {
  'font-size': '14px',
  '--f-xxxs': '0.6rem',
  '--f-xxs': '0.7rem',
  '--f-xs': '0.8rem',
  '--f-s': '0.9rem',
  '--f-m': '1rem',
  '--f-l': '1.3rem',
  '--f-xl': '1.35rem',
  '--f-xxl': '1.5rem',
  '--f-xxxl': '18px',
}

export const baseFontSizeOptions = Object.keys(baseFontSize).map((item) => {
  return {
    label: item,
    value: `var(${item})`,
  }
})

export const namedFontSize = {
  '--f-module-title': 'var(--f-l)',
  '--f-card-title': 'var(--f-l)',
}
