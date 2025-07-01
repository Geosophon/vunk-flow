<script lang="ts" setup>
import type { __VkLogicFlow } from '@vunk-flow/components/logic-flow'
import { VkLogicFlow } from '@vunk-flow/components/logic-flow'
import { nextTick } from 'vue'
import { RegisterBaseNode } from '@/workflow/base-node'
import { RegisterStartNode, StartNodeConst } from '@/workflow/start-node'

const handleLoad: __VkLogicFlow.OnLoad = async ({ lf }) => {
  await nextTick()
  lf.render({
    nodes: [
      {
        type: 'base-node',
        x: 1980,
        y: 3340,
        properties: {
          title: '基础节点',
          count: 0,
        },
      },

      StartNodeConst.node
    ],
    edges: [],
  })

  setTimeout(() => lf.fitView())

}

const flowOptions: __VkLogicFlow.DefaultOptions = {
  grid: true,
  textEdit: false,
}
</script>

<template>
  <VkLogicFlow :default-options="flowOptions" @load="handleLoad">
    <RegisterBaseNode />
    <RegisterStartNode />
  </VkLogicFlow>
</template>
