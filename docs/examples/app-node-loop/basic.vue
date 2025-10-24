<script lang="ts" setup>
import type LogicFlow from '@logicflow/core'
import type { __VkAppNodeLoop } from '@vunk-flow/components/app-node-loop'
import { VkAppFlow } from '@vunk-flow/components/app-flow'
import { VkAppMenu } from '@vunk-flow/components/app-menu'
import { VkAppNodeImageUnderstanding, VkAppNodeImageUnderstandingConst } from '@vunk-flow/components/app-node-image-understanding'
import { VkAppNodeLoop } from '@vunk-flow/components/app-node-loop'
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
    {
      type: 'VkAppNodeLoop',
      x: 600,
      y: 200,
      properties: {
        collapsed: false,
        label: '循环处理图像',
        flow: {
          nodes: [
            {
              ...VkAppNodeImageUnderstandingConst.defaultNode,
              x: 300,
              y: 200,
            },
          ],
          edges: [],
        },
        input: [],
        output: [],
      } as __VkAppNodeLoop.NodeProperties,
    },
  ],
}
</script>

<template>
  <div h-500px>
    <VkAppFlow>
      <VkAppNodeUserUpload />
      <VkAppNodeImageUnderstanding />

      <VkAppNodeLoop>
        <template #flow>
          <VkAppNodeImageUnderstanding />
        </template>
        <template #menu="{ anchor, node }">
          <VkAppMenu
            :anchor="anchor"
            :node="node"
          ></VkAppMenu>
        </template>
      </VkAppNodeLoop>

      <VkLogicFlowRender
        :model-value="defaultData"
        :fit-view="false"
      ></VkLogicFlowRender>

      <template #menu="{ anchor, node }">
        <VkAppMenu
          :anchor="anchor"
          :node="node"
        ></VkAppMenu>
      </template>
    </VkAppFlow>
  </div>
</template>
