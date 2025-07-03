<script lang="ts" setup>
import type { __VkLogicFlow } from '@vunk-flow/components/logic-flow'
import type { __VkRegisterNode } from '@vunk-flow/components/register-node'
import { VkLogicFlow } from '@vunk-flow/components/logic-flow'
import { VkRegisterEdge } from '@vunk-flow/components/register-edge'
import { VkRegisterNode } from '@vunk-flow/components/register-node'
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
        id: '21', // 节点ID，需要全局唯一，不传入内部会自动生成一个ID
        type: 'rect', // 节点类型，可以传入LogicFlow内置的7种节点类型，也可以注册自定义节点后传入自定义类型
        x: 100, // 节点形状中心在x轴位置
        y: 100, // 节点形状中心在y轴的位置
        text: 'Origin Usage-rect 21', // 节点文本
        properties: { // 自定义属性，用于存储需要这个节点携带的信息，可以传入宽高以重设节点的宽高
          width: 160,
          height: 80,
        },
      },
      {
        id: '50',
        type: 'circle',
        x: 300,
        y: 300,
        text: 'Origin Usage-circle',
        properties: {
          r: 60,
        },
      },
    ],
    // 边数据
    edges: [
      {
        id: 'rect-2-circle', // 边ID，性质与节点ID一样
        type: 'custom-vue-edge', // 边类型
        sourceNodeId: '50', // 起始节点Id
        targetNodeId: '21', // 目标节点Id
      },
    ],
  })
}

const getDefaultAnchor: __VkRegisterNode.GetDefaultAnchor = function () {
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
      <VkRegisterEdge type="custom-vue-edge">
        <template #default>
          <div>哈哈哈</div>
        </template>
      </VkRegisterEdge>
    </VkLogicFlow>
  </div>
</template>
