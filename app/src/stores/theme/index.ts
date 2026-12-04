import { useTheme } from '@/composables/use-root-styles'
import { defineStore } from 'pinia'

export const useThemeStore = defineStore('theme', () => {
  const theme = useTheme('ZZPT_ADMIN')
  return theme
})
