<script lang="ts" setup>
import type LogicFlow from '@logicflow/core'
import { VkAppNodeStart, VkAppNodeStartConst } from '@vunk-flow/components/app-node-start'
import { VkLogicFlow } from '@vunk-flow/components/logic-flow'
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
    <VkLogicFlow>
      <VkAppNodeStart />

      <VkLogicFlowRender
        :model-value="defaultData"
      ></VkLogicFlowRender>
    </VkLogicFlow>
  </div>
</template>
