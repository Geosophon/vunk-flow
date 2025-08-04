<script lang="ts" setup>
import type LogicFlow from '@logicflow/core'
import { VkAppFlow } from '@vunk-flow/components/app-flow'
import { VkAppNodeStart, VkAppNodeStartConst } from '@vunk-flow/components/app-node-start'
import { VkLogicFlowRender } from '@vunk-flow/components/logic-flow-render'

const defaultData: LogicFlow.GraphConfigData = {
  edges: [],
  nodes: [
    VkAppNodeStartConst.defaultNode,
  ],
}
</script>

<template>
  <div h-500px>
    <VkAppFlow>
      <VkAppNodeStart />

      <VkLogicFlowRender
        :model-value="defaultData"
      ></VkLogicFlowRender>
    </VkAppFlow>
  </div>
</template>
