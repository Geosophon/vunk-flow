import type { NormalObject } from '@vunk/core'
import type { Ref } from 'vue'
import { ToggleHandler } from '@vunk/core/shared/utils-class'
import { loadStyleString } from '@vunk/core/shared/utils-dom'
import { computed, ref, watch } from 'vue'
import { useSharedDark } from './use-shared-dark'

type ThemeMode = 'default' | 'dark'

/**
 * 把一组 CSS 变量写成 `<style>` 标签，并按 key 落到 localStorage，
 * 刷新后可以复原用户自定义的主题。
 */
class RootStyleToggle extends ToggleHandler<NormalObject> {
  private key: string
  private mode: ThemeMode
  private selector: string

  constructor (key: string, mode: ThemeMode = 'default', selector = ':root') {
    super()
    this.key = `${key}_${mode}`
    this.mode = mode
    this.selector = selector
  }

  add (styles: NormalObject = {}) {
    const body = Object.entries(styles)
      .filter(([, value]) => !!value)
      .map(([key, value]) => `${key}:${value}`)
      .join(';')

    const selector = this.mode === 'default'
      ? this.selector
      : `html.dark${this.selector === ':root' ? '' : ` ${this.selector}`}`

    this.removeHandler = loadStyleString(`${selector}{${body};}`)
    localStorage.setItem(this.key, JSON.stringify(styles))
  }

  current (): NormalObject {
    try {
      return JSON.parse(localStorage.getItem(this.key) || '{}')
    }
    catch {
      return {}
    }
  }
}

/**
 * 单模式（不带 dark）的样式表，常用于字号 / 间距这类与主题无关的令牌。
 */
export function useRootStyles (key: string, selector = ':root'): Ref<NormalObject> {
  const toggle = new RootStyleToggle(key, 'default', selector)
  const styles = ref<NormalObject>(toggle.current())

  watch(() => styles.value, (v) => {
    toggle.reset(v)
  }, { immediate: true, deep: true })

  return styles
}

/**
 * 带 dark 模式的样式表，暗色切换时自动换成 `html.dark` 作用域。
 */
export function useRootStylesWithMode (key: string): Ref<NormalObject> {
  const isDark = useSharedDark()

  const toggles = {
    default: new RootStyleToggle(key, 'default'),
    dark: new RootStyleToggle(key, 'dark'),
  }

  const currentToggle = computed(() => {
    return toggles[isDark.value ? 'dark' : 'default']
  })

  const styles = ref<NormalObject>({})

  watch(() => currentToggle.value, () => {
    styles.value = currentToggle.value.current()
  }, { immediate: true })

  watch(() => styles.value, (v) => {
    currentToggle.value.reset(v)
  }, { immediate: true, deep: true })

  return styles
}

/**
 * 一整套主题样式表（颜色 / 字号 / 间距 / 菜单 / 顶栏 / 表格）。
 *
 * `pre` 是 localStorage 的命名空间前缀，换值等于换一套用户主题存档。
 */
export function useTheme (pre = 'VUNK_FLOW') {
  const colorStyles = useRootStylesWithMode(`${pre}_COLOR_STYLES`)
  const fontSizeStyles = useRootStyles(`${pre}_FONT_SIZE_STYLES`)
  const fontSizeNamedStyles = useRootStyles(`${pre}_FONT_SIZE_NAMED_STYLES`)
  const gapBaseStyles = useRootStyles(`${pre}_GAP_BASE_STYLES`)
  const gapNamedStyles = useRootStyles(`${pre}_GAP_NAMED_STYLES`)
  const menuStyles = useRootStylesWithMode(`${pre}_MENU_STYLES`)
  const cardStyles = useRootStyles(`${pre}_CARD_STYLES`, '.el-card')
  const buttonPrimaryStyles = useRootStyles(`${pre}_BUTTON_PRIMARY_STYLES`, '.el-button--primary')
  const tableV2Styles = useRootStyles(`${pre}_TABLE_V2_STYLES`, '.el-table-v2')

  const layoutTopClassName = 'layout-top'
  const layoutTopStyles = useRootStyles(`${pre}_LAYOUT_TOP_STYLES`, `.${layoutTopClassName}`)

  return {
    gapBaseStyles,
    gapNamedStyles,
    layoutTopClassName,
    layoutTopStyles,
    colorStyles,
    menuStyles,
    fontSizeStyles,
    fontSizeNamedStyles,
    cardStyles,
    tableV2Styles,
    buttonPrimaryStyles,
  }
}
