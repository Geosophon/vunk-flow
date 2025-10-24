<script lang="ts" setup>
import type LogicFlow from '@logicflow/core'
import type { __VkLogicFlow } from '@vunk-flow/components/logic-flow'
import type { NodeProperties } from './types'

import { VkEdgeMaxkb } from '@vunk-flow/components/edge-maxkb'

import { useLogicFlow, VkLogicFlow } from '@vunk-flow/components/logic-flow'
import { VkLogicFlowRender } from '@vunk-flow/components/logic-flow-render'
import { VkMenuSingletonRenderer } from '@vunk-flow/components/menu-singleton'
import { VkNodeSegmentRenderer } from '@vunk-flow/components/node-segment'
import { useNodeModel, useNodeProperties } from '@vunk-flow/composables'
import { Dagre } from '@vunk-flow/shared/plugins'
import { VkResizable } from '@vunk/core/components/resizable'
import { onBeforeUnmount, shallowRef } from 'vue'
import { provideLoopNodeContext } from './use'

defineProps({
  full: {
    type: Boolean,
    default: true,
  },
})
const emit = defineEmits({
  load: (e: __VkLogicFlow.LoadEvent) => e,
})

const parentLf = useLogicFlow()
const properties = useNodeProperties() as NodeProperties
const node = useNodeModel()

provideLoopNodeContext({
  node,
  lf: parentLf,
  properties,
})

function getPct () {
  return 1 / parentLf.getTransform().SCALE_X
}

const lf = shallowRef<LogicFlow>()

function handleLoad (e: __VkLogicFlow.LoadEvent) {
  lf.value = e.lf
  lf.value.on('history:change', onHistoryChange)
  lf.value.graphModel.parentLogicFlow = parentLf
  emit('load', e)
}

onBeforeUnmount(() => {
  lf.value?.off('history:change', onHistoryChange)
})

function onHistoryChange () {
  if (!lf.value)
    return
  const properties = node.properties as unknown as NodeProperties

  // 直接修改 node，避免触发 Vue 的响应式更新
  properties.flow = lf.value.getGraphData() as LogicFlow.GraphConfigData
}

const flowOptions: __VkLogicFlow.DefaultOptions = {
  grid: true,
  textEdit: false,
  adjustEdge: false,
  plugins: [Dagre],
}
</script>

<template>
  <VkResizable
    v-model:width="properties.flowWidth"
    v-model:height="properties.flowHeight"
    :min-height="100"
    :min-width="200"
    :get-pct="getPct"
    :disabled="full"
    @wheel.stop
  >
    <VkLogicFlow
      class="register-loop-node__flow"
      :default-options="flowOptions"
      :default-edge-type="VkEdgeMaxkb.name"
      @mousedown.stop
      @load="handleLoad"
    >
      <VkEdgeMaxkb></VkEdgeMaxkb>
      <VkNodeSegmentRenderer>
        <VkMenuSingletonRenderer>
          <template #menu="e">
            <slot name="menu" v-bind="e" />
          </template>
          <slot></slot>
        </VkMenuSingletonRenderer>
      </VkNodeSegmentRenderer>

      <VkLogicFlowRender
        :model-value="properties.flow"
        :fit-view="false"
      ></VkLogicFlowRender>
    </VkLogicFlow>
  </VkResizable>
</template>
