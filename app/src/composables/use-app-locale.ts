import type { InjectionKey, Ref } from 'vue'
import { inject } from 'vue'

export type AppLanguage = 'zh-cn' | 'en' | 'ar'

export interface AppLocaleContext {
  language: Ref<AppLanguage>
  setLanguage: (language: AppLanguage) => void
}

export const appLocaleContextKey: InjectionKey<AppLocaleContext> = Symbol('appLocaleContext')

export function useAppLocale () {
  const context = inject(appLocaleContextKey)
  if (!context) {
    throw new Error('useAppLocale must be used inside app locale provider')
  }
  return context
}
