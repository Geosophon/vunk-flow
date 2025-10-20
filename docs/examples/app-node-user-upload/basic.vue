<script lang="ts" setup>
import type LogicFlow from '@logicflow/core'
import { VkAppFlow } from '@vunk-flow/components/app-flow'
import { VkAppNodeUserUpload, VkAppNodeUserUploadConst } from '@vunk-flow/components/app-node-user-upload'
import { VkLogicFlowRender } from '@vunk-flow/components/logic-flow-render'

const defaultData: LogicFlow.GraphConfigData = {
  edges: [],
  nodes: [
    {
      ...VkAppNodeUserUploadConst.defaultNode,
      x: 200,
      y: 200,
    },
  ],
}
</script>

<template>
  <div h-500px>
    <VkAppFlow>
      <VkAppNodeUserUpload />

      <VkLogicFlowRender
        :model-value="defaultData"
        :fit-view="false"
      ></VkLogicFlowRender>
    </VkAppFlow>
  </div>
</template>
