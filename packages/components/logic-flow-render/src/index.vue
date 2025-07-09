<script lang="ts" setup>
import { watchPausable } from '@vueuse/core'
import { useLogicFlow, useLogicFlowEmitter } from '@vunk-flow/composables'
import { nextTick, onMounted } from 'vue'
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
})
emitterOn('graph:rendered', ({ data }) => {
  dataWatcher.stop()
  console.log('graph:rendered', data)
  emit('update:modelValue', data)
  nextTick(dataWatcher.resume)
})
onMounted(() => {
  lf.render(props.modelValue)
})
</script>

<template>
  <slot></slot>
</template>
