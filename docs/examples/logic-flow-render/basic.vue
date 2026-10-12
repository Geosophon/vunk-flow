<script lang="ts" setup>
import { VkLogicFlow } from '@vunk-flow/components/logic-flow'
import { VkLogicFlowRender } from '@vunk-flow/components/logic-flow-render'
import { VkNodeDefault } from '@vunk-flow/components/node-default'
import { ref } from 'vue'

const renderData = {
  // 节点数据
  nodes: [
    {
      id: '21', // 节点ID，需要全局唯一，不传入内部会自动生成一个ID
      type: 'node-default', // 节点类型，可以传入LogicFlow内置的7种节点类型，也可以注册自定义节点后传入自定义类型
      x: 100, // 节点形状中心在x轴位置
      y: 100, // 节点形状中心在y轴的位置
      text: 'Origin Usage-rect', // 节点文本
    },
    {
      id: '50',
      type: 'circle',
      x: 50,
      y: -100,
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
      type: 'polyline', // 边类型
      sourceNodeId: '50', // 起始节点Id
      targetNodeId: '21', // 目标节点Id
      targetAnchorId: '21-start',
    },
  ],
}

const flowData = ref(renderData)
</script>

<template>
  <div h-350px>
    <VkLogicFlow
      :default-options="{
        grid: true,
        textEdit: false,
        adjustEdge: false,
      }"
    >
      <VkNodeDefault
        type="node-default"
        :anchors="['start']"
      >
        <div class="custom-node-content">
          <div h-200px>
            Custom Node
          </div>
        </div>
      </VkNodeDefault>
      <VkLogicFlowRender
        v-model="flowData"
      ></VkLogicFlowRender>
    </VkLogicFlow>
  </div>
</template>
