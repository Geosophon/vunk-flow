import { LIB_PRE } from '@lib-env/build-constants'
import { capitalize } from 'vue'

// vk => Vk
const pre = capitalize(LIB_PRE)

export function createIndexStr (capName) {
  return `import { App } from 'vue'
import ${pre}${capName} from './src/index.vue'
export * as __${pre}${capName} from './src/types'

${pre}${capName}.install = (app: App): void => {
  app.component(${pre}${capName}.name || '${pre}${capName}', ${pre}${capName})
}
export {
  ${pre}${capName},
}
export default ${pre}${capName}
`
}

export function createTypesStr () {
  return `
export {}
`
}

export function createVueStr (capName: string) {
  return `<script lang="ts" setup>
import { props as dProps, emits } from './ctx'

defineOptions({
  name: '${pre}${capName}',
})
const props = defineProps(dProps)
const emit = defineEmits(emits)
</script>

<template>
  <div>${capName}</div>
</template>
`
}

export function createCtxStr () {
  return `import { PropType } from 'vue'

export const props = {
  modelValue: {
    type: Object as PropType<unknown>,
    default: () => ({}),
  },
}

export const emits = {
}`
}
