<script lang="ts" setup>
import type { __VkLogicFlow } from '@vunk-flow/components/logic-flow'
import { VkEdgeMaxkb } from '@vunk-flow/components/edge-maxkb'
import { VkLogicFlow } from '@vunk-flow/components/logic-flow'
import { VkNodeSegmentRenderer } from '@vunk-flow/components/node-segment'
import { Dagre } from '@vunk-flow/shared/plugins'
import { nextTick } from 'vue'
import { AiChatNodeConst } from '@/workflow/ai-chat-node'
import { BaseNodeConst, RegisterBaseNode } from '@/workflow/base-node'
import { LoopNodeConst } from '@/workflow/loop-node'
import { NodeControl } from '@/workflow/node-control'
import { RegisterStartNode, StartNodeConst } from '@/workflow/start-node'
import Registers from './register'

const handleLoad: __VkLogicFlow.OnLoad = async ({ lf }) => {
  await nextTick()
  lf.render({
    nodes: [
      BaseNodeConst.node,
      StartNodeConst.node,
      AiChatNodeConst.node,
      LoopNodeConst.node,
    ],
    edges: [],
  })

  setTimeout(() => lf.fitView())
}

const flowOptions: __VkLogicFlow.DefaultOptions = {
  grid: true,
  textEdit: false,
  adjustEdge: false,

  plugins: [Dagre],
}
</script>

<template>
  <VkLogicFlow
    :default-options="flowOptions"
    :default-edge-type="VkEdgeMaxkb.name"
    @load="handleLoad"
  >
    <VkNodeSegmentRenderer>
      <RegisterBaseNode />
      <RegisterStartNode />

      <Registers></Registers>

      <VkEdgeMaxkb />

      <NodeControl />
    </VkNodeSegmentRenderer>
  </VkLogicFlow>
</template>
