/**
 * 主题令牌出口。
 *
 * 原先从 `@skzz/platform/theme` 引入，现由 app 自持，只依赖 Element Plus 的
 * CSS 变量约定，不再需要公司侧主题包。
 */
export * from './element-plus'
export * from './font'
export * from './gap'
export * from './layout'

/** UnoCSS shortcuts */
export const unoShortcuts = {
  'gap-main-x': 'plr-page ptb-main-pt',
  'gap-form-x': 'plr-form-pl ptb-form-pt',
}

/** UnoCSS 语义色，指向 Element Plus 的 CSS 变量 */
export const unoThemeColors = {
  primary: 'var(--el-color-primary)',
  success: 'var(--el-color-success)',
  warning: 'var(--el-color-warning)',
  danger: 'var(--el-color-danger)',
  info: 'var(--el-color-info)',
  white: 'var(--el-color-white)',
  black: 'var(--el-color-black)',
  text: {
    primary: 'var(--el-text-color-primary)',
    secondary: 'var(--el-text-color-secondary)',
    tertiary: 'var(--el-text-color-tertiary)',
    placeholder: 'var(--el-text-color-placeholder)',
    disabled: 'var(--el-text-color-disabled)',
  },
  border: {
    base: 'var(--el-border-color)',
    light: 'var(--el-border-color-light)',
    lighter: 'var(--el-border-color-lighter)',
    extraLight: 'var(--el-border-color-extra-light)',
    dark: 'var(--el-border-color-dark)',
    darker: 'var(--el-border-color-darker)',
  },
  fill: {
    base: 'var(--el-fill-color)',
    light: 'var(--el-fill-color-light)',
    lighter: 'var(--el-fill-color-lighter)',
    extraLight: 'var(--el-fill-color-extra-light)',
    dark: 'var(--el-fill-color-dark)',
    darker: 'var(--el-fill-color-darker)',
    blank: 'var(--el-fill-color-blank)',
  },
  bg: {
    base: 'var(--el-bg-color)',
    page: 'var(--el-bg-color-page)',
    overlay: 'var(--el-bg-color-overlay)',
  },
}
