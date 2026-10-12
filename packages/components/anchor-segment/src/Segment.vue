<script lang="ts" setup>
import type { PropType } from 'vue'
import type { AnchorSegmentAttrs, GetAnchor } from './types'
import { useLogicFlow, useMobxRef, useNodeModel } from '@vunk-flow/composables'
import { updateEdgesByAnchor } from '@vunk-flow/shared/lf'
import { noop } from '@vunk/shared/function'
import { nextTick, onBeforeUnmount, ref, watch, watchEffect } from 'vue'
import { Segment } from './core'

defineOptions({
  name: 'VkAnchorSegment',
  inheritAttrs: false,
})
const props = defineProps({
  id: { // anchor id
    type: String,
    required: false,
  },
  getAnchor: {
    type: Function as PropType<GetAnchor>,
    default: noop,
  },
})

const node = useNodeModel()
const lf = useLogicFlow()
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
    id: props.id,
    relative: getRelativePosition(),
  })
  bindProps.value = data

  nextTick(() => {
    // 触发锚点位置更新
    // anchorsContext 不是可观察对象，需要通知节点重新读取锚点配置
    ;(node as unknown as { updateAnchors?: () => void }).updateAnchors?.()

    if (props.id) {
      node.graphModel.getAnchorOutgoingEdge(props.id)
      updateEdgesByAnchor(lf, props.id)
    }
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

onBeforeUnmount(del)

function del () {
  // 使用 graphModel 直接删除
  const gm = node.graphModel
  if (!props.id)
    return

  const toDelete = [
    ...gm.getAnchorIncomingEdge(props.id),
    ...gm.getAnchorOutgoingEdge(props.id),
  ].map(e => e.id).filter(Boolean)
  toDelete.forEach(id => gm.deleteEdgeById(id))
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
