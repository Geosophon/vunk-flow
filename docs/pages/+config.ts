import type { Config } from 'vike/types'
import vikeVue from 'vike-vue/config'
import vikeVueContent from 'vike-vue-content/config'

export default {
  title: 'Vunk Flow',
  description: 'Vunk Flow 组件文档',
  prerender: true,
  extends: [vikeVue, vikeVueContent],
} satisfies Config
