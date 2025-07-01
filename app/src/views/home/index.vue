<script lang="ts" setup>
import type { __VkLogicFlow } from '@vunk-flow/components/logic-flow'
import { VkLogicFlow } from '@vunk-flow/components/logic-flow'
import { nextTick } from 'vue'
import { RegisterBaseNode, BaseNodeConst } from '@/workflow/base-node'
import { RegisterStartNode, StartNodeConst } from '@/workflow/start-node'
import { AiChatNodeConst, RegisterAiChatNode } from '@/workflow/ai-chat-node'

const handleLoad: __VkLogicFlow.OnLoad = async ({ lf }) => {
  await nextTick()
  lf.render({
    nodes: [
      BaseNodeConst.node,
      StartNodeConst.node,
      AiChatNodeConst.node,
    ],
    edges: [],
  })

  setTimeout(() => lf.fitView())

}

const flowOptions: __VkLogicFlow.DefaultOptions = {
  grid: true,
  textEdit: false,
  adjustEdgeMiddle: true,
}
</script>

<template>
  <VkLogicFlow :default-options="flowOptions" @load="handleLoad">
    <RegisterBaseNode />
    <RegisterStartNode />
    <RegisterAiChatNode />
  </VkLogicFlow>
</template>
