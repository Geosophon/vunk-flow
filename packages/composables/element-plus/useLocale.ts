import type { LocaleContext, TranslatorOption } from 'element-plus/es/hooks/use-locale'
import type { Language } from 'element-plus/es/locale'
import type { Ref } from 'vue'
import { useLocale as useElementPlusLocale } from 'element-plus'

export type TranslateWithFallback = (
  path: string,
  fallback: string,
  option?: TranslatorOption
) => string

export type LocaleContextWithFallback = LocaleContext & {
  tr: TranslateWithFallback
}

function translateFallback (fallback: string, option?: TranslatorOption) {
  return fallback.replace(
    /\{(\w+)\}/g,
    (_, key) => `${option?.[key] ?? `{${key}}`}`,
  )
}

export function useLocale (localeOverrides?: Ref<Language | undefined>): LocaleContextWithFallback {
  const locale = useElementPlusLocale(localeOverrides)

  const tr = (path: string, fallback: string, option?: TranslatorOption) => {
    const value = locale.t(path, option)
    return value === path ? translateFallback(fallback, option) : value
  }

  return {
    ...locale,
    tr,
  }
}
