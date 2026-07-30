import type { OnCreateAppSync } from 'vike-vue/types'
import ElementPlus, { ID_INJECTION_KEY } from 'element-plus'

export const onCreateApp: OnCreateAppSync = (pageContext) => {
  const { app } = pageContext
  app.use(ElementPlus)
  app.provide(ID_INJECTION_KEY, {
    prefix: 1024,
    current: 0,
  })
}
