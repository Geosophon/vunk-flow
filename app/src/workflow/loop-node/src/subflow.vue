<script lang="ts" setup>
import type { __VkLogicFlow } from '@vunk-flow/components/logic-flow'
import { useLogicFlow, VkLogicFlow } from '@vunk-flow/components/logic-flow'
import { VkLogicFlowRender } from '@vunk-flow/components/logic-flow-render'
import { useNodeProperties } from '@vunk-flow/composables'
import { sleep } from '@vunk/core/shared/utils-promise'
import { VkResizable } from './resizable'

const lf = useLogicFlow()
const properties = useNodeProperties()

function getPct () {
  return 1 / lf.getTransform().SCALE_X
}

function handleLoad (e: __VkLogicFlow.LoadEvent) {
  sleep(100).then(() => {
    e.lf.fitView()
  })
}
</script>

<template>
  <VkResizable
    v-model:width="properties.flowWidth"
    v-model:height="properties.flowHeight"
    :min-height="100"
    :min-width="200"
    :get-pct="getPct"
  >
    <VkLogicFlow
      class="register-loop-node__flow"
      :default-options="{
        grid: true,
        adjustEdge: false,
      }"
      @mousedown.stop
      @load="handleLoad"
    >
      <slot></slot>

      <VkLogicFlowRender
        v-model="properties.flow"
      ></VkLogicFlowRender>
    </VkLogicFlow>
  </VkResizable>
</template>
