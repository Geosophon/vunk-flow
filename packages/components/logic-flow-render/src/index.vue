<script lang="ts" setup>
import { watchPausable } from '@vueuse/core'
import { useLogicFlow, useLogicFlowEmitter } from '@vunk-flow/composables'
import { nextTick } from 'vue'
import { props as dProps, emits } from './ctx'

defineOptions({
  name: 'VkLogicFlowRender',
})
const props = defineProps(dProps)
const emit = defineEmits(emits)
const { emitterOn } = useLogicFlowEmitter()
const lf = useLogicFlow()

const dataWatcher = watchPausable(() => props.modelValue, (newValue) => {
  lf.render(newValue)
}, { immediate: true })

emitterOn('graph:rendered', ({ data }) => {
  dataWatcher.stop()
  emit('update:modelValue', data)
  nextTick(dataWatcher.resume)
})
</script>

<template>
  <slot></slot>
</template>
