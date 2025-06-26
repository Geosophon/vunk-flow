<script lang="ts" setup>
import type { __VkLogicFlow } from '@vunk-flow/components/logic-flow'
import type { __VkRegister } from '@vunk-flow/components/register'
import { VkLogicFlow } from '@vunk-flow/components/logic-flow'
import { VkRegister } from '@vunk-flow/components/register'
import { nextTick } from 'vue'

const flowOptions: __VkLogicFlow.DefaultOptions = {
  grid: true,
  textEdit: false,
}
const handleLoad: __VkLogicFlow.OnLoad = async ({ lf }) => {
  await nextTick()
  lf.render({
    nodes: [
      {
        type: 'custom-vue-node',
        x: 500,
        y: 200,
        properties: {
          title: 'Click Me',
          count: 0,
        },
      },
    ],
    edges: [],
  })
}

const getDefaultAnchor: __VkRegister.GetDefaultAnchor = function () {
  const { x, y, width } = this
  return [
    {
      x: x + width / 2,
      y,
    },
  ]
}
</script>

<template>
  <div h-400px>
    <VkLogicFlow
      :default-options="flowOptions"
      @load="handleLoad"
    >
      <VkRegister
        type="custom-vue-node"
        :get-default-anchor="getDefaultAnchor"
      >
        <template #default="{ node, properties }">
          <ElCard h-200px w-400px :header="node.properties.title">
            <p> count: {{ properties.count }}</p>
            <ElButton
              @click="() => properties.count++"
            >
              click
            </ElButton>
          </ElCard>
        </template>
      </VkRegister>
    </VkLogicFlow>
  </div>
</template>
