<script lang="ts" setup>
import type LogicFlow from '@logicflow/core'
import { VkAppFlow } from '@vunk-flow/components/app-flow'
import { VkAppNodeStart, VkAppNodeStartConst } from '@vunk-flow/components/app-node-start'
import { VkLogicFlowRender } from '@vunk-flow/components/logic-flow-render'

const defaultData: LogicFlow.GraphConfigData = {
  edges: [],
  nodes: [
    {
      ...VkAppNodeStartConst.defaultNode,
      x: 200,
      y: 200,
    },
  ],
}
</script>

<template>
  <div h-500px>
    <VkAppFlow>
      <VkAppNodeStart />

      <VkLogicFlowRender
        :model-value="defaultData"
        :fit-view="false"
      ></VkLogicFlowRender>
    </VkAppFlow>
  </div>
</template>
