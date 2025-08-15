<script lang="ts" setup>
import type { PropType } from 'vue'
import type { AnchorSegmentAttrs, GetAnchor } from './types'
import { useMobxRef, useNodeModel, useNodeProperties } from '@vunk-flow/composables'
import { noop } from '@vunk/shared/function'
import { nextTick, ref, shallowRef, watch, watchEffect } from 'vue'
import { Segment } from './core'

defineOptions({
  name: 'VkAnchorSegment',
  inheritAttrs: false,
})
const props = defineProps({
  id: {
    type: String,
    required: false,
  },
  getAnchor: {
    type: Function as PropType<GetAnchor>,
    default: noop,
  },
})

const node = useNodeModel()
const segmentRef = ref<HTMLSpanElement | null>(null)
const nodeViewRef = ref<HTMLDivElement | null>(null)
watchEffect(() => {
  nodeViewRef.value = segmentRef.value
    ?.closest('.custom-vue-node-content')
    ?? null
})

const bindProps = ref({} as AnchorSegmentAttrs)

const nodePosition = useMobxRef(() => [
  node.x,
  node.y,
  node.width,
  node.height,
])

watchEffect(read)
watch(nodePosition, read, { deep: true })

function read () {
  const data = props.getAnchor!.call(node, {
    relative: getRelativePosition(),
  })
  bindProps.value = data

  nextTick(() => {
    // 触发锚点位置更新
    node.moveTo(node.x, node.y)
  })
}

function getPct () {
  return 1 / node.graphModel.transformModel.SCALE_X
}

function getRelativePosition () {
  const element = segmentRef.value
  const container = nodeViewRef.value

  if (!element || !container)
    return { x: 0, y: 0, width: 0, height: 0 }

  const elRect = element.getBoundingClientRect()
  const containerRect = container.getBoundingClientRect()

  return {
    x: (elRect.left - containerRect.left + container.scrollLeft) * getPct(),
    y: (elRect.top - containerRect.top + container.scrollTop) * getPct(),
    width: elRect.width,
    height: elRect.height,

  }
}
</script>

<template>
  <div
    ref="segmentRef"
    class="vk-anchor-segment"
    v-bind="$attrs"
  >
  </div>
  <Segment
    :id="id"
    v-bind="bindProps"
  ></Segment>
</template>

<style>
.vk-anchor-segment{
  opacity: 0;
  width: 100%;
}
</style>
