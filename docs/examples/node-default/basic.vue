<script lang="ts" setup>
import type { VueNodeModel } from '@logicflow/vue-node-registry'

import type { __VkAnchorSegment } from '@vunk-flow/components/anchor-segment'
import type { __VkLogicFlow } from '@vunk-flow/components/logic-flow'
import { VkAnchorSegment } from '@vunk-flow/components/anchor-segment'
import { VkLogicFlow } from '@vunk-flow/components/logic-flow'

import { VkNodeDefault } from '@vunk-flow/components/node-default'
import { nextTick } from 'vue'

const renderData = {
  // 节点数据
  nodes: [
    {
      id: '21', // 节点ID，需要全局唯一，不传入内部会自动生成一个ID
      type: 'node-default', // 节点类型，可以传入LogicFlow内置的7种节点类型，也可以注册自定义节点后传入自定义类型
      x: 100, // 节点形状中心在x轴位置
      y: 100, // 节点形状中心在y轴的位置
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
      properties: {
        r: 60,
      },
    },
  ],
  // 边数据
  edges: [

  ],
}

const flowLoad: __VkLogicFlow.OnLoad = async ({ lf }) => {
  await nextTick()
  lf.render(renderData)
}

function getAnchor (
  this: VueNodeModel,
  e: __VkAnchorSegment.GetAnchorEvent,
): __VkAnchorSegment.AnchorSegmentAttrs {
  const { relative } = e
  return {
    x: this.x + this.width / 2,
    y: this.y - this.height / 2 + relative.y,
    id: `${this.id}_bottom`,
  }
}
</script>

<template>
  <div h-400px>
    <VkLogicFlow
      :default-options="{
        grid: true,
      }"
      @load="flowLoad"
    >
      <VkNodeDefault type="node-default" :anchors="['start', 'segment']">
        <div>
          <h3>Node Default</h3>
          <p>这是一个默认节点的示例。</p>
          <VkAnchorSegment
            :get-anchor="getAnchor"
          ></VkAnchorSegment>

          32132131

          <h3>Node Default</h3>
          <p>这是一个默认节点的示例。</p>
          <h3>Node Default</h3>
          <p>这是一个默认节点的示例。</p>
        </div>
        <template #anchor_pane>
          321321
        </template>
      </VkNodeDefault>
    </VkLogicFlow>
  </div>
</template>
