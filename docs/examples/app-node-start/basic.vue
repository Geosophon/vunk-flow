<script lang="ts" setup>
import type LogicFlow from '@logicflow/core'
import { VkAppNodeStart } from '@vunk-flow/components/app-node-start'
import { VkLogicFlow } from '@vunk-flow/components/logic-flow'
import { VkLogicFlowRender } from '@vunk-flow/components/logic-flow-render'

const defaultData: LogicFlow.GraphConfigData = {
  edges: [],
  nodes: [
    {
      id: 'start',
      type: 'VkAppNodeStart',
      x: 100,
      y: 100,
      properties: {
        title: 'Start Node',
        description: 'This is the start node of the flow.',
      },
    },
  ],
}
</script>

<template>
  <div h-500px>
    <VkLogicFlow>
      <VkAppNodeStart />

      <VkLogicFlowRender
        :model-value="defaultData"
      ></VkLogicFlowRender>
    </VkLogicFlow>
  </div>
</template>
