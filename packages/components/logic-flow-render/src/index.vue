<script lang="ts" setup>
import { useLogicFlow } from '@vunk-flow/composables'
import { isEmptyObject } from '@vunk/shared/object'
import { nextTick, watch, watchEffect } from 'vue'
import { props as dProps } from './ctx'

defineOptions({
  name: 'VkLogicFlowRender',
})
const props = defineProps(dProps)
const lf = useLogicFlow()

watchEffect(() => {
  if (!props.modelValue || isEmptyObject(props.modelValue)) {
    return
  }
  lf.clearData()
  props.fitView && lf.once('graph:rendered', async () => {
    await props.fitViewAwait()
    fitView()
  })
  nextTick(() => {
    lf.render(props.modelValue)
  })
})

watch(() => props.fitView, (v) => {
  if (!v) {
    lf.off('graph:rendered', fitView)
  }
})

function fitView () {
  if (typeof props.fitView === 'object') {
    lf.fitView(
      props.fitView.verticalOffset,
      props.fitView.horizontalOffset,
    )
  }
  else {
    lf.fitView()
  }
}
</script>

<template>
  <slot></slot>
</template>
